import urjaClient from "../client/urjaClient.js";

export async function ensurePortalSession(req, res, next) {
  try {
    await urjaClient.ensureLogin();

    next();
  } catch (err) {
    next(err);
  }
}