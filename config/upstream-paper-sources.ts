// Machine-readable adapter identifiers shared with the backend registry.
export const restrictedSourceIds = {
  university: "uoronline",
  technicalUniversity: "rtuonline",
  archive: "pyqonline",
};

export const previewWatermarkNames = [...Object.values(restrictedSourceIds), "nextoper"];
