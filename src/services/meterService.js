import urjaClient from "../client/urjaClient.js";

class MeterService {
  async getMeters(page, search) {
    return urjaClient.getMeters(page, search);
  }

  async getMeter(id) {
    return urjaClient.getMeterDetails(id);
  }

  async getEnergy(id) {
    return urjaClient.getEnergy(id);
  }

  async getGeo(id) {
  return urjaClient.getGeo(id);
}
}

export default new MeterService();