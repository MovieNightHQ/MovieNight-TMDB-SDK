import type { RequestOptions, Requester } from "../../core/request.js";
import type { OperationQuery, V3Response } from "../../types/overrides.js";
import { callEndpoint } from "../helpers.js";

export interface ListsCreateParams extends OperationQuery<"list-create"> {
  name: string;
  description?: string;
  language?: string;
}
export type ListsCreateResponse = V3Response<"list-create">;

export type ListsDeleteParams = OperationQuery<"list-delete">;
export type ListsDeleteResponse = V3Response<"list-delete">;

export type ListsDetailsParams = OperationQuery<"list-details">;
export type ListsDetailsResponse = V3Response<"list-details">;

export interface ListsAddMovieParams extends OperationQuery<"list-add-movie"> {
  media_id: number;
}
export type ListsAddMovieResponse = V3Response<"list-add-movie">;

export type ListsClearParams = OperationQuery<"list-clear">;
export type ListsClearResponse = V3Response<"list-clear">;

export type ListsItemStatusParams = OperationQuery<"list-check-item-status">;
export type ListsItemStatusResponse = V3Response<"list-check-item-status">;

export interface ListsRemoveMovieParams
  extends OperationQuery<"list-remove-movie"> {
  media_id: number;
}
export type ListsRemoveMovieResponse = V3Response<"list-remove-movie">;

export function createListsNamespace(request: Requester) {
  return {
    create(params: ListsCreateParams, options?: RequestOptions) {
      const { name, description, language, ...query } = params;
      return callEndpoint<ListsCreateResponse>(
        request,
        "lists.create",
        undefined,
        query,
        {
          name,
          ...(description !== undefined ? { description } : {}),
          ...(language !== undefined ? { language } : {}),
        },
        options,
      );
    },
    delete(
      listId: number,
      params: ListsDeleteParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<ListsDeleteResponse>(
        request,
        "lists.delete",
        { list_id: listId },
        params,
        undefined,
        options,
      );
    },
    details(
      listId: number,
      params?: ListsDetailsParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<ListsDetailsResponse>(
        request,
        "lists.details",
        { list_id: listId },
        params,
        undefined,
        options,
      );
    },
    addMovie(
      listId: number,
      params: ListsAddMovieParams,
      options?: RequestOptions,
    ) {
      const { media_id, ...query } = params;
      return callEndpoint<ListsAddMovieResponse>(
        request,
        "lists.addMovie",
        { list_id: listId },
        query,
        { media_id },
        options,
      );
    },
    clear(
      listId: number,
      params: ListsClearParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<ListsClearResponse>(
        request,
        "lists.clear",
        { list_id: listId },
        params,
        undefined,
        options,
      );
    },
    itemStatus(
      listId: number,
      params?: ListsItemStatusParams,
      options?: RequestOptions,
    ) {
      return callEndpoint<ListsItemStatusResponse>(
        request,
        "lists.itemStatus",
        { list_id: listId },
        params,
        undefined,
        options,
      );
    },
    removeMovie(
      listId: number,
      params: ListsRemoveMovieParams,
      options?: RequestOptions,
    ) {
      const { media_id, ...query } = params;
      return callEndpoint<ListsRemoveMovieResponse>(
        request,
        "lists.removeMovie",
        { list_id: listId },
        query,
        { media_id },
        options,
      );
    },
  };
}

export type ListsNamespace = ReturnType<typeof createListsNamespace>;
