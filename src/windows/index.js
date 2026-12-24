const windowComponents = {
    terminal: () => import("./Terminal"),
    safari: () => import("./Safari"),
    resume: () => import("./Resume"),
    finder: () => import("./Finder"),
    txtfile: () => import("./Text"),
    imgfile: () => import("./Image"),
    contact: () => import("./Contact"),
    photos: () => import("./Photos"),
};

export default windowComponents;
