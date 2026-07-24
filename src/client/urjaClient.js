import axios from "axios";
import { wrapper } from "axios-cookiejar-support";
import { CookieJar } from "tough-cookie";

import config from "../config/env.js";
import { parseMeterDetails } from "../utils/parser.js";

class UrjaClient {
  constructor() {
    this.jar = new CookieJar();

    this.client = wrapper(
      axios.create({
        baseURL: config.BASE_URL,
        jar: this.jar,
        withCredentials: true,
        headers: {
          Accept: "application/json",
          Origin: config.BASE_URL,
          Referer: `${config.BASE_URL}/login`,
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36",
        },
      })
    );

    this.isLoggedIn = false;
  }

  /**
   * Login to Urja Portal
   */
  async login() {
    try {
      const body = new URLSearchParams();

      body.append("email", config.EMAIL);
      body.append("password", config.PASSWORD);

      const response = await this.client.post("/login", body.toString(), {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json",
          "x-sveltekit-action": "true",
        },
        maxRedirects: 0,
        validateStatus: status => status < 500,
      });

      console.log("\n========== LOGIN ==========");
      console.log("Status:", response.status);
      console.log("Response:", response.data);

      const cookies = await this.jar.getCookies(config.BASE_URL);

      console.log("Cookies:", cookies);

      if (cookies.length === 0) {
        throw new Error("No session cookie received.");
      }

      if (
        response.data?.type === "redirect" &&
        response.data?.location === "/meters"
      ) {
        // Visit /meters once just like the browser does
        await this.client.get("/meters");

        this.isLoggedIn = true;

        console.log("✅ Logged into Urja Portal");

        return true;
      }

      throw new Error("Unexpected login response.");
    } catch (error) {
      console.error("\n❌ Login Failed");

      console.error(
        error.response?.status,
        error.response?.data || error.message
      );

      throw error;
    }
  }

  /**
   * Ensure authenticated session exists
   */
  async ensureLogin() {
    if (!this.isLoggedIn) {
      await this.login();
    }
  }

  /**
   * Retry request once if session expires
   */
  async request(callback) {
    try {
      await this.ensureLogin();

      return await callback();
    } catch (error) {
      const status = error.response?.status;

      if (status === 401 || status === 403) {
        console.log("Session expired. Logging in again...");

        this.isLoggedIn = false;

        await this.login();

        return await callback();
      }

      throw error;
    }
  }

  /**
   * GET /portal/meters/search
   */
  async getMeters(page = 1, query = "") {
    return this.request(async () => {
      const response = await this.client.get("/portal/meters/search", {
        params: {
          q: query,
          page,
        },
      });

      return response.data;
    });
  }

  /**
   * GET /meters/:id/__data.json
   */
  async getMeterDetails(meterId) {
    return this.request(async () => {
      const response = await this.client.get(
        `/meters/${meterId}/__data.json`,
        {
          params: {
            "x-sveltekit-invalidated": "001",
          },
        }
      );

      return parseMeterDetails(response.data);
    });
  }

  /**
   * GET /portal/meters/:id/energy
   */
  async getEnergy(meterId) {
    return this.request(async () => {
      const response = await this.client.get(
        `/portal/meters/${meterId}/energy`
      );

      return {
        data: response.data.data.map(reading => ({
          timestamp: reading.timestamp,
          kwh: Number(reading.kwh),
          kvah: Number(reading.kvah),
          voltR: Number(reading.voltR),
        })),
      };
    });
  }

  /**
   * GET /portal/meters/:id/geo
   */
  async getGeo(meterId) {
    return this.request(async () => {
      const response = await this.client.get(
        `/portal/meters/${meterId}/geo`
      );

      return {
        latitude: Number(response.data.data.latitude),
        longitude: Number(response.data.data.longitude),
      };
    });
  }
}

export default new UrjaClient();