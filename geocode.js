/**
 * Checks if a point is inside a polygon using the ray casting algorithm.
 * @param {number[]} point - The point coordinates [x, y].
 * @param {number[][]} vs - The polygon vertices, an array of [x, y] arrays.
 * @returns {boolean} - True if the point is inside the polygon, otherwise false.
 */
function is_point_in_polygon(point, vs) {
    const x = point[0], y = point[1];
    let inside = false;
    for (let i = 0, j = vs.length - 1; i < vs.length; j = i++) {
        const xi = vs[i][0], yi = vs[i][1];
        const xj = vs[j][0], yj = vs[j][1];
        
        const intersect = ((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
        if (intersect) {
            inside = !inside;
        }
    }
    return inside;
}
exports.is_point_in_polygon = is_point_in_polygon;
/**
 * 
 * @param {*} geojson geojson object 
 * @param {*} x 
 * @param {*} y 
 * @param {*} code_property
 */
function geo_code_point(geojson, x, y, code_property){
    const point = [parseFloat(x), parseFloat(y)];
    let code = null;
    let found = false;

    // Loop through each parish feature in the GeoJSON
    for (const feature of geojson.features) {
        const geometry = feature.geometry;
        if (geometry.type === "Polygon") {
            // Single polygon
            if (is_point_in_polygon(point, geometry.coordinates[0])) {
                code = feature.properties[code_property];
                found = true;
                break;
            }
        } else if (geometry.type === "MultiPolygon") {
            // Check all polygons in a MultiPolygon
            for (const polygon of geometry.coordinates) {
                if (is_point_in_polygon(point, polygon[0])) {
                    code = feature.properties[code_property];
                    found = true;
                    break;
                }
            }
            if (found) {
                break;
            }
        }
    }
    return code;
}
exports.geo_code_point = geo_code_point;
