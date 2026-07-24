import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.3",

    info: {
      title: "Flock Energy - Urja Meter Ops API",
      version: "1.0.0",
      description:
        "A clean REST API wrapper around the legacy Urja Meter Ops portal.",
    },

    servers: [
      {
        url: "http://localhost:3000",
        description: "Local Development",
      },
    ],

    tags: [
      {
        name: "Meters",
        description: "Meter Management APIs",
      },
    ],

    components: {
      schemas: {
        Meter: {
          type: "object",
          properties: {
            meterId: {
              type: "string",
              example: "J100000",
            },
            serialNo: {
              type: "string",
              example: "SE33962",
            },
            make: {
              type: "string",
              example: "HPL",
            },
            phaseType: {
              type: "string",
              example: "single",
            },
            installStatus: {
              type: "string",
              example: "Installed",
            },
            dtCode: {
              type: "string",
              example: "DT-001",
            },
          },
        },

        MeterDetail: {
          type: "object",
          properties: {
            meterId: {
              type: "string",
              example: "J100000",
            },

            details: {
              type: "object",
              example: {
                serialNo: "SE33962",
                make: "HPL",
                phaseType: "single",
                installationStatus: "Installed",
                installationType: "Whole Current",
              },
            },

            hierarchy: {
              type: "object",
              example: {
                zone: "Jaipur Zone 1",
                circle: "Circle 1",
                division: "Division 1",
                subdivision: "Subdivision 1",
                subStation: "Substation 1",
                feeder: "Feeder 1",
                dt: "Malviya Nagar DT 1",
              },
            },
          },
        },

        EnergyReading: {
          type: "object",
          properties: {
            timestamp: {
              type: "string",
              example: "24/06/2026 10:30",
            },
            kwh: {
              type: "number",
              example: 48448.04,
            },
            kvah: {
              type: "number",
              example: 52323.88,
            },
            voltR: {
              type: "number",
              example: 225,
            },
          },
        },

        GeoLocation: {
          type: "object",
          properties: {
            latitude: {
              type: "number",
              example: 26.938961,
            },
            longitude: {
              type: "number",
              example: 75.830956,
            },
          },
        },

        Error: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: false,
            },
            message: {
              type: "string",
              example: "Route not found",
            },
          },
        },
      },
    },
  },

  apis: ["./src/routes/*.js"],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;