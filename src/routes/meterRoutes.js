import express from "express";
import meterController from "../controllers/meterController.js";

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Meters
 *   description: Meter APIs
 */

/**
 * @swagger
 * /api/v1/meters:
 *   get:
 *     summary: Get paginated list of smart meters
 *     description: Returns a paginated list of smart meters.
 *     tags: [Meters]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           example: 1
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *           example: J100000
 *     responses:
 *       200:
 *         description: List of meters.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Meter'
 */
router.get("/meters", meterController.getMeters);

/**
 * @swagger
 * /api/v1/meters/{id}:
 *   get:
 *     summary: Get meter details
 *     tags: [Meters]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           example: J100000
 *     responses:
 *       200:
 *         description: Meter information.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/MeterDetail'
 */
router.get("/meters/:id", meterController.getMeter);

/**
 * @swagger
 * /api/v1/meters/{id}/energy:
 *   get:
 *     summary: Get energy readings
 *     tags: [Meters]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           example: J100000
 *     responses:
 *       200:
 *         description: Energy history.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/EnergyReading'
 */
router.get("/meters/:id/energy", meterController.getEnergy);

/**
 * @swagger
 * /api/v1/meters/{id}/geo:
 *   get:
 *     summary: Get meter coordinates
 *     tags: [Meters]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           example: J100000
 *     responses:
 *       200:
 *         description: Geographic coordinates.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GeoLocation'
 */
router.get("/meters/:id/geo", meterController.getGeo);

export default router;