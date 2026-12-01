// Dynamic CSV and GeoJSON export builders operating directly on live application state.

function escapeCsvCell(value) {
  if (value === null || value === undefined) return '""';
  const str = String(value).replace(/"/g, '""');
  return `"${str}"`;
}

export function buildCsvFromRecords(rows, columns) {
  const headerLine = columns.map((col) => escapeCsvCell(col.label)).join(',');
  const dataLines = rows.map((row) =>
    columns.map((col) => escapeCsvCell(row[col.key])).join(',')
  );
  return [headerLine, ...dataLines].join('\r\n');
}

export function buildIndiaGeoJson(records, metadata = {}) {
  const features = records
    .filter((rec) => typeof rec.lat === 'number' && typeof rec.lng === 'number')
    .map((rec) => ({
      type: 'Feature',
      geometry: {
        type: 'Point',
        coordinates: [rec.lng, rec.lat]
      },
      properties: {
        id: rec.id,
        name: rec.name,
        disasterType: rec.disasterType || rec.type || 'Unspecified',
        state: rec.state,
        district: rec.district,
        severity: rec.severity || rec.damageCategory || 'Unspecified',
        priority: rec.priority || rec.inspectionPriority || 'Unspecified',
        areaHectares: rec.areaHectares ?? null,
        coordinateQuality: rec.coordinateQuality || 'Sample Demo Reference',
        georeferenceMethod: rec.georeferenceMethod || rec.geographicReference || 'GPS-free GIS alignment',
        source: rec.source || 'ASTRAVOX Demo Dataset',
        timestampIst: rec.timestamp || rec.lastScan || rec.detectedIst || 'IST',
        verificationStatus: rec.verificationStatus || 'Demo / Preliminary',
        isDemo: true
      }
    }));

  return {
    type: 'FeatureCollection',
    name: 'ASTRAVOX_India_Edition_Export',
    metadata: {
      exportedAtIst:
        new Date().toLocaleString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour12: false
        }) + ' IST',
      gpsDependency: false,
      isDemo: true,
      disclaimer:
        'Independent student prototype. Fictional/sample test coordinates unless verified from authoritative datasets.',
      ...metadata
    },
    features
  };
}

export function triggerFileDownload(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
