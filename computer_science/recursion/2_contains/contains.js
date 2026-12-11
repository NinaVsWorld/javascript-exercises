const contains = function(obj, value) {
    const objValues = Object.values(obj);

    // return true immediately if value is in objValues
    if (objValues.includes(value)) return true;
    
    // filters for only objects (JS treats null as object)
    const objects = objValues.filter(v => typeof v === "object" && v !== null);

    return objects.some(nestedObj => contains(nestedObj, value));
};
module.exports = contains;
