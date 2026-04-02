import { MockData } from "../assets/MockData";

const LEGACY_COMMERCE_STORAGE_KEY = "hema-ecommerce-state";
const COMMERCE_STORAGE_PREFIX = "hema-ecommerce-state";
const AUTH_USERS_KEY = "hema-auth-users";
const AUTH_SESSION_KEY = "hema-auth-session";

const productCatalog = new Map(MockData.map((product) => [product.id, product]));

const createEmptyCartState = () => ({
    products: [],
    totalQuantity: 0,
    totalPrice: 0,
});

const createEmptyWishlistState = () => ({
    products: [],
    totalQuantity: 0,
});

const getCartItemKey = (item) => `${item.id}-${item.selectedWeight || "default"}`;

export const createEmptyCommerceState = () => ({
    cart: createEmptyCartState(),
    wishlist: createEmptyWishlistState(),
});

const getStorage = () => {
    if (typeof window === "undefined") {
        return null;
    }

    return window.localStorage;
};

const normalizeEmail = (email = "") => email.trim().toLowerCase();

const toNumber = (value, fallback = 0) => {
    const parsedValue = Number(value);
    return Number.isFinite(parsedValue) ? parsedValue : fallback;
};

const sanitizeUser = (user) => {
    if (!user || typeof user !== "object") {
        return null;
    }

    const safeId = user.id;
    const safeName = String(user.name || "").trim();
    const safeEmail = normalizeEmail(user.email);

    if (!safeId || !safeName || !safeEmail) {
        return null;
    }

    return {
        id: safeId,
        name: safeName,
        email: safeEmail,
    };
};

const parseStoredJson = (storage, key, fallbackValue) => {
    try {
        const storedValue = storage.getItem(key);

        if (!storedValue) {
            return fallbackValue;
        }

        return JSON.parse(storedValue);
    } catch {
        return fallbackValue;
    }
};

const getStoredUsers = () => {
    const storage = getStorage();

    if (!storage) {
        return [];
    }

    const storedUsers = parseStoredJson(storage, AUTH_USERS_KEY, []);

    if (!Array.isArray(storedUsers)) {
        return [];
    }

    return storedUsers
        .map((user) => {
            const safeUser = sanitizeUser(user);
            const safePassword =
                typeof user?.password === "string" ? user.password : "";

            if (!safeUser || !safePassword) {
                return null;
            }

            return {
                ...safeUser,
                password: safePassword,
            };
        })
        .filter(Boolean);
};

const saveStoredUsers = (users) => {
    const storage = getStorage();

    if (!storage) {
        return;
    }

    storage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
};

const createUserId = () =>
    `user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const getCommerceStorageKey = (currentUser) => {
    const userId = currentUser?.id || "guest";
    return `${COMMERCE_STORAGE_PREFIX}:${userId}`;
};

const getProductSnapshot = (item) => {
    if (!item || typeof item !== "object") {
        return null;
    }

    const id = toNumber(item.id, null);

    if (id === null) {
        return null;
    }

    const catalogProduct = productCatalog.get(id);
    const fallbackProduct = {
        id,
        name: item.name || item.title || "",
        price: toNumber(item.price),
        image: item.image || "",
        description: item.description || "",
        weights: Array.isArray(item.weights) ? item.weights : [],
    };

    if (!catalogProduct) {
        return fallbackProduct;
    }

    return {
        ...fallbackProduct,
        id: catalogProduct.id,
        name: catalogProduct.name || catalogProduct.title || fallbackProduct.name,
        price: toNumber(catalogProduct.price, fallbackProduct.price),
        image: catalogProduct.image || fallbackProduct.image,
        description: catalogProduct.description || fallbackProduct.description,
        weights: Array.isArray(catalogProduct.weights)
            ? catalogProduct.weights
            : fallbackProduct.weights,
    };
};

const buildCartState = (savedCart) => {
    const storedProducts = Array.isArray(savedCart?.products)
        ? savedCart.products
        : [];

    const products = storedProducts
        .map((item) => {
            const product = getProductSnapshot(item);

            if (!product) {
                return null;
            }

            const quantity = Math.max(1, Math.floor(toNumber(item.quantity, 1)));

            return {
                id: product.id,
                cartKey: getCartItemKey(item),
                name: product.name,
                price: product.price,
                quantity,
                totalPrice: product.price * quantity,
                image: product.image,
                selectedWeight: item.selectedWeight || "",
            };
        })
        .filter(Boolean);

    return {
        products,
        totalQuantity: products.reduce((total, item) => total + item.quantity, 0),
        totalPrice: products.reduce((total, item) => total + item.totalPrice, 0),
    };
};

const buildWishlistState = (savedWishlist) => {
    const storedProducts = Array.isArray(savedWishlist?.products)
        ? savedWishlist.products
        : [];
    const seenIds = new Set();

    const products = storedProducts
        .map((item) => {
            const product = getProductSnapshot(item);

            if (!product || seenIds.has(product.id)) {
                return null;
            }

            seenIds.add(product.id);
            return product;
        })
        .filter(Boolean);

    return {
        products,
        totalQuantity: products.length,
    };
};

const buildCommerceState = (savedState) => ({
    cart: buildCartState(savedState?.cart),
    wishlist: buildWishlistState(savedState?.wishlist),
});

export const loadPersistedAuthState = () => {
    const storage = getStorage();

    if (!storage) {
        return {
            currentUser: null,
        };
    }

    const sessionUser = sanitizeUser(
        parseStoredJson(storage, AUTH_SESSION_KEY, null)
    );

    return {
        currentUser: sessionUser,
    };
};

export const savePersistedAuthState = (currentUser) => {
    const storage = getStorage();

    if (!storage) {
        return;
    }

    const safeUser = sanitizeUser(currentUser);

    if (!safeUser) {
        storage.removeItem(AUTH_SESSION_KEY);
        return;
    }

    storage.setItem(AUTH_SESSION_KEY, JSON.stringify(safeUser));
};

export const loadPersistedState = (currentUser = null) => {
    const storage = getStorage();

    if (!storage) {
        return createEmptyCommerceState();
    }

    try {
        const scopedState = storage.getItem(getCommerceStorageKey(currentUser));

        if (scopedState) {
            return buildCommerceState(JSON.parse(scopedState));
        }

        if (!currentUser) {
            const legacyState = storage.getItem(LEGACY_COMMERCE_STORAGE_KEY);

            if (legacyState) {
                return buildCommerceState(JSON.parse(legacyState));
            }
        }

        return createEmptyCommerceState();
    } catch (error) {
        console.error("Unable to load saved cart and wishlist.", error);
        return createEmptyCommerceState();
    }
};

export const savePersistedCommerceState = (currentUser, state) => {
    const storage = getStorage();

    if (!storage) {
        return;
    }

    try {
        const serializedState = JSON.stringify({
            cart: {
                products: state.cart.products.map((item) => ({
                    id: item.id,
                    quantity: item.quantity,
                    name: item.name,
                    price: item.price,
                    image: item.image,
                    selectedWeight: item.selectedWeight || "",
                })),
            },
            wishlist: {
                products: state.wishlist.products.map((item) => ({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    image: item.image,
                    description: item.description,
                })),
            },
        });

        storage.setItem(getCommerceStorageKey(currentUser), serializedState);
    } catch (error) {
        console.error("Unable to save cart and wishlist.", error);
    }
};

export const registerStoredUser = ({ name, email, password }) => {
    const trimmedName = name.trim();
    const normalizedEmail = normalizeEmail(email);

    if (!trimmedName || !normalizedEmail || !password) {
        return {
            success: false,
            message: "Please fill in all fields.",
        };
    }

    if (password.length < 6) {
        return {
            success: false,
            message: "Password must be at least 6 characters.",
        };
    }

    const existingUsers = getStoredUsers();
    const isEmailAlreadyUsed = existingUsers.some(
        (user) => user.email === normalizedEmail
    );

    if (isEmailAlreadyUsed) {
        return {
            success: false,
            message: "An account with this email already exists.",
        };
    }

    const newUser = {
        id: createUserId(),
        name: trimmedName,
        email: normalizedEmail,
        password,
    };

    saveStoredUsers([...existingUsers, newUser]);

    const safeUser = sanitizeUser(newUser);
    savePersistedAuthState(safeUser);

    return {
        success: true,
        user: safeUser,
    };
};

export const loginStoredUser = ({ email, password }) => {
    const normalizedEmail = normalizeEmail(email);
    const existingUsers = getStoredUsers();
    const matchedUser = existingUsers.find(
        (user) => user.email === normalizedEmail && user.password === password
    );

    if (!matchedUser) {
        return {
            success: false,
            message: "Invalid email or password.",
        };
    }

    const safeUser = sanitizeUser(matchedUser);
    savePersistedAuthState(safeUser);

    return {
        success: true,
        user: safeUser,
    };
};

