import { useCallback, useEffect, useState } from "react";
import type { Product, ProductCategory } from "@/content/catalogo";
import {
  fetchCategories,
  fetchProductBySlug,
  fetchProducts,
  fetchServiceBySlug,
  type ServiceView,
} from "@/lib/catalog";

export type AsyncState<T> = {
  data: T | undefined;
  isLoading: boolean;
  error: Error | undefined;
  refetch: () => void;
};

const INITIAL = { data: undefined, isLoading: true, error: undefined } as const;

function toError(error: unknown): Error {
  return error instanceof Error ? error : new Error(String(error));
}

/** Lista de categorías del catálogo desde Strapi. */
export function useCategories(): AsyncState<ProductCategory[]> {
  const [state, setState] = useState<Omit<AsyncState<ProductCategory[]>, "refetch">>(INITIAL);
  const [tick, setTick] = useState(0);
  const refetch = useCallback(() => setTick((value) => value + 1), []);

  useEffect(() => {
    let active = true;
    setState(INITIAL);
    fetchCategories()
      .then((data) => active && setState({ data, isLoading: false, error: undefined }))
      .catch(
        (error: unknown) =>
          active && setState({ data: undefined, isLoading: false, error: toError(error) }),
      );
    return () => {
      active = false;
    };
  }, [tick]);

  return { ...state, refetch };
}

/** Todos los productos del catálogo desde Strapi. */
export function useProducts(): AsyncState<Product[]> {
  const [state, setState] = useState<Omit<AsyncState<Product[]>, "refetch">>(INITIAL);
  const [tick, setTick] = useState(0);
  const refetch = useCallback(() => setTick((value) => value + 1), []);

  useEffect(() => {
    let active = true;
    setState(INITIAL);
    fetchProducts()
      .then((data) => active && setState({ data, isLoading: false, error: undefined }))
      .catch(
        (error: unknown) =>
          active && setState({ data: undefined, isLoading: false, error: toError(error) }),
      );
    return () => {
      active = false;
    };
  }, [tick]);

  return { ...state, refetch };
}

/** Un producto por slug; `data` queda undefined si no existe. */
export function useProduct(slug: string | undefined): AsyncState<Product | undefined> {
  const [state, setState] = useState<Omit<AsyncState<Product | undefined>, "refetch">>(INITIAL);
  const [tick, setTick] = useState(0);
  const refetch = useCallback(() => setTick((value) => value + 1), []);

  useEffect(() => {
    if (!slug) {
      setState({ data: undefined, isLoading: false, error: undefined });
      return;
    }
    let active = true;
    setState(INITIAL);
    fetchProductBySlug(slug)
      .then((data) => active && setState({ data, isLoading: false, error: undefined }))
      .catch(
        (error: unknown) =>
          active && setState({ data: undefined, isLoading: false, error: toError(error) }),
      );
    return () => {
      active = false;
    };
  }, [slug, tick]);

  return { ...state, refetch };
}

/** Un servicio (solución) por slug desde Strapi. */
export function useService(slug: string): AsyncState<ServiceView | undefined> {
  const [state, setState] = useState<Omit<AsyncState<ServiceView | undefined>, "refetch">>(INITIAL);
  const [tick, setTick] = useState(0);
  const refetch = useCallback(() => setTick((value) => value + 1), []);

  useEffect(() => {
    let active = true;
    setState(INITIAL);
    fetchServiceBySlug(slug)
      .then((data) => active && setState({ data, isLoading: false, error: undefined }))
      .catch(
        (error: unknown) =>
          active && setState({ data: undefined, isLoading: false, error: toError(error) }),
      );
    return () => {
      active = false;
    };
  }, [slug, tick]);

  return { ...state, refetch };
}
