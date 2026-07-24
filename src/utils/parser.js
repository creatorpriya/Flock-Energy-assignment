export function parseMeterDetails(response) {
  const node = response.nodes.find((n) => n.type === "data");

  if (!node) {
    throw new Error("Meter details not found.");
  }

  const data = node.data;

  const hierarchy = data[21] || {};

  return {
    meterId: hierarchy["Meter ID"] || data[1],

    serialNo: data[8],

    make: data[11],

    phaseType: data[14],

    installationStatus: hierarchy["Installation Status"] || data[17],

    installationType: hierarchy["Installation Type"] || data[20],

    hierarchy: {
      zone: hierarchy.Zone,

      circle: hierarchy.Circle,

      division: hierarchy.Division,

      subdivision: hierarchy.Subdivision,

      subStation: hierarchy["Sub Station"],

      feeder: hierarchy.Feeder,

      dt: hierarchy.DT,
    },
  };
}