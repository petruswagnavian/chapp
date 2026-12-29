import {Asset} from "expo-asset";

export const defaultPersonImage: number = require("../assets/images/default_person.png");

//Every [pid].webp in this folder is bundled, so adding a person's picture is just adding the file
const imageContext = require.context("../assets/images/persons", false, /\.webp$/);
const personImages = new Map<string, number>(
    imageContext.keys().map((key: string) => [
        key.replace(/^\.\//, "").replace(/\.webp$/, ""),
        imageContext(key) as number,
    ])
);

export function getPersonImage(pid: string): number | undefined {
    return personImages.get(pid);
}

//width / height
export function getImageAspect(image: number): number | undefined {
    const {width, height} = Asset.fromModule(image);
    return width && height ? width / height : undefined;
}

//Circles use the picture at full width, taken from the top. Anything below 1.25x the width is
//ignored, and the circle shows the middle of what is left. Never squeezed or stretched.
const maxCircleHeightRatio = 1.25;

//The scaled picture's size and top/left offset inside a circle of the given diameter
export function getCircleCrop(image: number, diameter: number) {
    const heightRatio = 1 / (getImageAspect(image) ?? 1);
    if (heightRatio < 1) { //wider than tall: fill the height and center sideways
        const width = diameter / heightRatio;
        return {width, height: diameter, top: 0, left: (diameter - width) / 2};
    }
    const usedRatio = Math.min(heightRatio, maxCircleHeightRatio);
    return {
        width: diameter,
        height: diameter * heightRatio,
        top: -diameter * (usedRatio - 1) / 2,
        left: 0,
    };
}

//The same crop as a CSS object-position, for the map's <img> tags with object-fit: cover
export function getCircleObjectPosition(image: number): string {
    const {height, top} = getCircleCrop(image, 1);
    const y = height > 1 ? top / (1 - height) : 0.5;
    return `50% ${(y * 100).toFixed(2)}%`;
}

export type WebViewImageUris = {
    default: string;
    byPid: Record<string, string>;
}

//The map's WebView can only load real URLs. In dev that is the Metro http URL. In a release build
//Android gives bundled images a bare resource name, which only native Images understand,
//so the picture is copied to a cache file and its file:// URL is used instead.
async function toWebViewUri(image: number): Promise<string> {
    const {name, type, hash, uri} = Asset.fromModule(image);
    if (__DEV__) return uri;
    //a fresh Asset, because fromModule marks Android images as already downloaded and skips the copy
    const copy = await new Asset({name, type, hash, uri}).downloadAsync();
    return copy.localUri ?? uri;
}

let webViewImageUris: Promise<WebViewImageUris> | null = null;

export function loadWebViewImageUris(): Promise<WebViewImageUris> {
    webViewImageUris ??= (async () => {
        const defaultUri = await toWebViewUri(defaultPersonImage).catch(() => "");
        const entries = await Promise.all([...personImages].map(async ([pid, image]) => {
            const uri = await toWebViewUri(image).catch((err) => {
                console.warn(`Could not prepare map image for ${pid}:`, err);
                return defaultUri;
            });
            return [pid, uri] as const;
        }));
        return {default: defaultUri, byPid: Object.fromEntries(entries)};
    })();
    return webViewImageUris;
}
