import { fetchAPI, fetchBySlug, getAllSlugs } from "@/helpers/api/fetch-api";
import { notFound, permanentRedirect } from "next/navigation";
import ProductPage from "./clientProductPage";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/helpers/seo/metadata";
import { setRequestLocale } from "next-intl/server";

export async function generateMetadata({ params }) {
    const {product_cat, product, locale} = await params;
    setRequestLocale(locale);
    const page = await fetchBySlug("prodotto", locale, product, product_cat);
    return buildMetadata({
        yoast: page?.yoast_head_json,
        pathname: "/[product_cat]/[product]",
        locale,
        value: product,
        translations: page?.wpml_translations,
        taxValues: [product_cat],
        taxonomies: ["categoria"],
        translationsTax: page?.wpml_translations_tax,
    });
}

export default async function Page({params}){
    const {product_cat, product, locale} = await params;

    const prodotto = await fetchBySlug("prodotto", locale, product, product_cat);
    if(!prodotto) notFound();
    const cat = prodotto.category_info;
    var mainCat = cat.filter(elem => elem.parent == 0)[0];
    if(decodeURIComponent(product_cat) != decodeURIComponent(mainCat.slug))
        permanentRedirect(`${locale!=='it'?`/${locale}`:''}/${mainCat.slug}/${product}`, 'push');

    var form = await fetchAPI('forms/1', {
        lang:locale
    }, true);
    return <ProductPage prodotto={prodotto} cat={cat} formObject={form} />;
}

export async function generateStaticParams() {
    const byLocale = await Promise.all(
        routing.locales.map(async (locale) => {
            const categories = await getAllSlugs("categoria", locale);
            const byCategory = await Promise.all(
                categories.map(async (cat) => {
                    const products = await getAllSlugs("prodotto", locale, { categoria: cat.id });
                    return products.map(({ slug }) => ({
                        locale,
                        product_cat: cat.slug,
                        product: slug,
                    }));
                }),
            );
            return byCategory.flat();
        }),
    );
    return byLocale.flat();
}
