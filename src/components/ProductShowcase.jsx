import Productcart from "./Productcart";

const ProductShowcase = ({
    title,
    accent = "Collection",
    description,
    products = [],
    badge = "Fresh Layout",
}) => {
    return (
        <section className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white/80 p-6 shadow-[0_30px_80px_-42px_rgba(15,23,42,0.45)] backdrop-blur-sm md:p-8">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[radial-gradient(circle_at_top,_rgba(239,68,68,0.12),_transparent_62%)]" />
            <div className="mb-8 flex justify-center">
                <div className="max-w-2xl text-center">
                    <p className="mb-3 inline-flex rounded-full border border-red-100 bg-red-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-red-600 transition duration-300 hover:scale-105">
                        {badge}
                    </p>
                    <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
                        {title} <span className="text-red-600">{accent}</span>
                    </h2>
                    {description ? (
                        <p className="mt-3 text-sm leading-6 text-gray-500 md:text-base">
                            {description}
                        </p>
                    ) : null}
                </div>
            </div>

            {products.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {products.map((product, index) => (
                        <div
                            key={product.id || index}
                            className="transform transition-all duration-300 hover:-translate-y-1"
                        >
                            <Productcart product={product} />
                        </div>
                    ))}
                </div>
            ) : (
                <div className="rounded-3xl border border-dashed border-gray-200 bg-gray-50 px-6 py-16 text-center">
                    <p className="text-lg font-semibold text-gray-700">No products found</p>
                    <p className="mt-2 text-sm text-gray-500">
                        Try another product name or clear the search box.
                    </p>
                </div>
            )}
        </section>
    );
};

export default ProductShowcase;
