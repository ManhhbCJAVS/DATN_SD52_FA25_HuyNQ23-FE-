// src/features/product/services/prod.service.ts

import axiosInstance from "@/configs/axios.config";
import { PATH } from "@/routers/routePaths";
import { IApiResponse, IPageResponse } from "@/types";
import { ICreateProductRequest, IProductParams, IProductResponse, IUpdateProductStatusRequest } from "../types/IProd.type";

export const prodService = {
    findProducts: async (params: IProductParams): Promise<IApiResponse<IPageResponse<IProductResponse>>> => {
        return axiosInstance.get<IApiResponse<IPageResponse<IProductResponse>>>(
            PATH.PRODUCT.LIST,
            {
                params: params,
                paramsSerializer: { indexes: null }
            }
        );
    },
    updateStatusProduct: async (params: IUpdateProductStatusRequest): Promise<IApiResponse<IProductResponse>> => {
        return axiosInstance.patch<IApiResponse<IProductResponse>>(
            PATH.PRODUCT.LIST,
            params
        );
    },
    /**
         * Tạo mới sản phẩm và biến thể
         * Method: POST /products
         */
    create: async (request: ICreateProductRequest): Promise<IApiResponse<IProductResponse>> => {
        return axiosInstance.post<IApiResponse<IProductResponse>>(
            PATH.PRODUCT.LIST,
            request
        );
    }


};