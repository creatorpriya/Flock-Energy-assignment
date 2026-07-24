import meterService from "../services/meterService.js";

class MeterController {
  /**
   * GET /api/v1/meters
   */
  async getMeters(req, res, next) {
    try {
      const page = Number(req.query.page || 1);
      const search = req.query.q || "";

      const meters = await meterService.getMeters(page, search);

      res.status(200).json({
        success: true,
        ...meters,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/meters/:id
   */
  async getMeter(req, res, next) {
    try {
      const meter = await meterService.getMeter(req.params.id);

      res.status(200).json({
        success: true,
        data: meter,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/meters/:id/energy
   */
  async getEnergy(req, res, next) {
    try {
      const energy = await meterService.getEnergy(req.params.id);

      res.status(200).json({
        success: true,
        ...energy,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/v1/meters/:id/geo
   */
  async getGeo(req, res, next) {
    try {
      const geo = await meterService.getGeo(req.params.id);

      res.status(200).json({
        success: true,
        data: geo,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new MeterController();