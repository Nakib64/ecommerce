"use client";

import React, { useState, useRef, useCallback, useEffect, useMemo } from 'react';
import CollectionSidebar from '@/components/CollectionSidebar';
import { useCollectionDetails, useCollectionFilters } from '@/hooks/useCollections';
import { useCollectionPageData } from '@/hooks/useCollectionPageData';
import { Product, CollectionFilters } from '@/types';
import CollectionHeader from '@/components/collections/CollectionHeader';
import CollectionToolbar from '@/components/collections/CollectionToolbar';
import CollectionGrid from '@/components/collections/CollectionGrid';
import MobileFilterDrawer from '@/components/collections/MobileFilterDrawer';
import Loading from '@/components/Loading';

interface MappedProduct {
    id: number;
    slug: string;
    title: string;
    price: string;
    originalPrice?: string;
    isSale: boolean;
    isInstantShip: boolean;
    image: string;
    categoryName: string;
}

export default function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = React.use(params);
    const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
    const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 100000]);
    const [sortBy, setSortBy] = useState('newest');
    const [isSortOpen, setIsSortOpen] = useState(false);
    const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
    const [products, setProducts] = useState<MappedProduct[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const observer = useRef<IntersectionObserver | null>(null);

    const { data: pageData } = useCollectionPageData();

    const mapProduct = useCallback((p: Product): MappedProduct => ({
        id: p.id,
        slug: p.slug,
        title: p.name,
        price: `₹${parseFloat(p.price.toString()).toLocaleString()}`,
        originalPrice: p.original_price ? `₹${parseFloat(p.original_price.toString()).toLocaleString()}` : undefined,
        isSale: p.is_sale,
        isInstantShip: p.tags?.includes('HOT'),
        image: p.images?.[0] || "",
        categoryName: slug
    }), [slug]);

    const { data: collectionRes, isLoading, isInitialLoading } = useCollectionDetails(slug, {
        page: currentPage,
        limit: 12,
        sort: sortBy,
        brands: selectedBrands.join(','),
        categories: selectedCategories.join(','),
        productTypes: selectedTypes.join(','),
        sizes: selectedSizes.join(','),
        minPrice: priceRange[0],
        maxPrice: priceRange[1]
    });

    const { data: dynamicFilters } = useCollectionFilters(slug);

    // Normalize filters to ensure type-safety between mock data and real API data
    const normalizedFilters = useMemo((): CollectionFilters | undefined => {
        if (dynamicFilters) return dynamicFilters;
        if (!pageData?.filters) return undefined;

        const f = pageData.filters;
        return {
            brands: (f.brand?.items || []).map((b: any, i: number) => ({ id: i, name: b.name, slug: b.name.toLowerCase() })),
            categories: (f.category?.items || []).map((c: string, i: number) => ({ id: i, name: c, slug: c.toLowerCase() })),
            productTypes: (f.productType?.items || []).map((t: string, i: number) => ({ id: i, name: t, slug: t.toLowerCase() })),
            sizes: (f.size?.items || []).map((s: string, i: number) => ({ id: i, value: s })),
            priceRange: { min: 0, max: 100000 }
        };
    }, [dynamicFilters, pageData]);

    // Handle products aggregation
    useEffect(() => {
        if (collectionRes) {
            const apiProducts = collectionRes.products?.map((item: any) => mapProduct(item.product)) || [];
            if (currentPage === 1) {
                setProducts(apiProducts);
            } else {
                setProducts(prev => [...prev, ...apiProducts]);
            }
        }
    }, [collectionRes, currentPage, mapProduct]);

    // Reset pagination on filter/sort change
    useEffect(() => {
        setCurrentPage(1);
    }, [selectedBrands, sortBy, slug]);

    const lastElementRef = useCallback((node: HTMLDivElement) => {
        if (isLoading) return;
        if (observer.current) observer.current.disconnect();

        observer.current = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && products.length < (collectionRes?.total || 0)) {
                setCurrentPage(prev => prev + 1);
            }
        });

        if (node) observer.current.observe(node);
    }, [isLoading, products.length, collectionRes?.total]);

    const handleBrandToggle = useCallback((brand: string) => {
        setSelectedBrands(prev =>
            prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
        );
    }, []);

    const handleCategoryToggle = useCallback((cat: string) => {
        setSelectedCategories(prev =>
            prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
        );
    }, []);

    const handleSizeToggle = useCallback((size: string) => {
        setSelectedSizes(prev =>
            prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
        );
    }, []);

    const handleTypeToggle = useCallback((type: string) => {
        setSelectedTypes(prev =>
            prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
        );
    }, []);

    const handleClearAll = useCallback(() => {
        setSelectedBrands([]);
        setSelectedCategories([]);
        setSelectedTypes([]);
        setSelectedSizes([]);
        setPriceRange([0, 100000]);
    }, []);

    if (!pageData) return <Loading minHeight="70vh" hasText />;

    return (
        <div className="w-full bg-white font-avenir">
            
            <CollectionHeader 
                banner={pageData.banner} 
                slug={slug} 
                homeLabel={pageData.ui.home} 
            />

            <div className="max-w-[1600px] mx-auto px-4 md:px-8 xl:px-12 py-12">
                
                <MobileFilterDrawer 
                    isOpen={isMobileFiltersOpen}
                    onClose={() => setIsMobileFiltersOpen(false)}
                    refineByLabel={pageData.ui.refineBy}
                    selectedBrands={selectedBrands}
                    onBrandToggle={handleBrandToggle}
                    selectedCategories={selectedCategories}
                    onCategoryToggle={handleCategoryToggle}
                    selectedTypes={selectedTypes}
                    onTypeToggle={handleTypeToggle}
                    selectedSizes={selectedSizes}
                    onSizeToggle={handleSizeToggle}
                    priceRange={priceRange}
                    onPriceChange={setPriceRange}
                    filters={normalizedFilters}
                    showProductsLabel={pageData.ui.showProducts}
                    productsCount={products.length}
                />

                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Sidebar */}
                    <div className="hidden lg:block">
                        <CollectionSidebar
                            selectedBrands={selectedBrands}
                            onBrandToggle={handleBrandToggle}
                            selectedCategories={selectedCategories}
                            onCategoryToggle={handleCategoryToggle}
                            selectedTypes={selectedTypes}
                            onTypeToggle={handleTypeToggle}
                            selectedSizes={selectedSizes}
                            onSizeToggle={handleSizeToggle}
                            priceRange={priceRange}
                            onPriceChange={setPriceRange}
                            filters={normalizedFilters}
                        />
                    </div>

                    {/* Main Content */}
                    <div className="flex-1">
                        <CollectionToolbar 
                            productsCount={products.length}
                            productsFoundLabel={pageData.ui.productsFound}
                            filtersLabel={pageData.ui.filters}
                            onMobileFiltersOpen={() => setIsMobileFiltersOpen(true)}
                            selectedBrands={selectedBrands}
                            onBrandToggle={handleBrandToggle}
                            clearAllLabel={pageData.ui.clearAll}
                            onClearAll={handleClearAll}
                            sortBy={sortBy}
                            setSortBy={setSortBy}
                            sortLabel={pageData.ui.sortLabel}
                            sortOptions={pageData.sortOptions}
                            isSortOpen={isSortOpen}
                            setIsSortOpen={setIsSortOpen}
                        />

                        <CollectionGrid 
                            products={products}
                            isLoading={isLoading}
                            isInitialLoading={isInitialLoading}
                            total={collectionRes?.total || 0}
                            lastElementRef={lastElementRef}
                            noMoreResultLabel={pageData.noMoreResult}
                            backToTopLabel={pageData.ui.backToTop}
                        />

                        {products.length === 0 && !isInitialLoading && !isLoading && (
                            <div className="w-full py-40 text-center">
                                <p className="text-[14px] font-bold text-gray-400 uppercase tracking-widest">{pageData.noMatch}</p>
                                <button onClick={handleClearAll} className="mt-4 text-[12px] font-black uppercase border-b-2 border-black">{pageData.ui.resetFilters}</button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
