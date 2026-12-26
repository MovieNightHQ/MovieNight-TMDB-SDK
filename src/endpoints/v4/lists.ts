import type { QueryValue, RequestOptions, Requester } from "../../core/request.js";
import type {
  V4ListsAddItemsParams,
  V4ListsAddItemsResponse,
  V4ListsClearResponse,
  V4ListsCreateParams,
  V4ListsCreateResponse,
  V4ListsDeleteResponse,
  V4ListsDetailsParams,
  V4ListsDetailsResponse,
  V4ListsItemStatusParams,
  V4ListsItemStatusResponse,
  V4ListsRemoveItemsParams,
  V4ListsRemoveItemsResponse,
  V4ListsUpdateItemsParams,
  V4ListsUpdateItemsResponse,
  V4ListsUpdateParams,
  V4ListsUpdateResponse,
} from "../../types/v4.js";
import { callEndpoint } from "../helpers.js";

export function createV4ListsNamespace(request: Requester) {
  return {
    details(
      listId: number,
      params?: V4ListsDetailsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<V4ListsDetailsResponse>(
        request,
        "v4.lists.details",
        { list_id: listId },
        params as Record<string, QueryValue> | undefined,
        undefined,
        options,
      );
    },
    create(params: V4ListsCreateParams, options?: RequestOptions) {
      return callEndpoint<V4ListsCreateResponse>(
        request,
        "v4.lists.create",
        undefined,
        undefined,
        params,
        options,
      );
    },
    update(
      listId: number,
      params: V4ListsUpdateParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<V4ListsUpdateResponse>(
        request,
        "v4.lists.update",
        { list_id: listId },
        undefined,
        params,
        options,
      );
    },
    delete(listId: number, options?: RequestOptions) {
      return callEndpoint<V4ListsDeleteResponse>(
        request,
        "v4.lists.delete",
        { list_id: listId },
        undefined,
        undefined,
        options,
      );
    },
    addItems(
      listId: number,
      params: V4ListsAddItemsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<V4ListsAddItemsResponse>(
        request,
        "v4.lists.addItems",
        { list_id: listId },
        undefined,
        params,
        options,
      );
    },
    updateItems(
      listId: number,
      params: V4ListsUpdateItemsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<V4ListsUpdateItemsResponse>(
        request,
        "v4.lists.updateItems",
        { list_id: listId },
        undefined,
        params,
        options,
      );
    },
    removeItems(
      listId: number,
      params: V4ListsRemoveItemsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<V4ListsRemoveItemsResponse>(
        request,
        "v4.lists.removeItems",
        { list_id: listId },
        undefined,
        params,
        options,
      );
    },
    clear(listId: number, options?: RequestOptions) {
      return callEndpoint<V4ListsClearResponse>(
        request,
        "v4.lists.clear",
        { list_id: listId },
        undefined,
        undefined,
        options,
      );
    },
    itemStatus(
      listId: number,
      params: V4ListsItemStatusParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<V4ListsItemStatusResponse>(
        request,
        "v4.lists.itemStatus",
        { list_id: listId },
        params as unknown as Record<string, QueryValue>,
        undefined,
        options,
      );
    },
  };
}

export type V4ListsNamespace = ReturnType<typeof createV4ListsNamespace>;
