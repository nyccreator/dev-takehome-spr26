/* eslint-disable @typescript-eslint/no-explicit-any */
// ^ disable rules because we are validating anys to make sure it conforms else erroring
import {
  BatchDeleteRequest,
  BatchEditStatusRequest,
  CreateItemRequest,
  EditStatusRequest,
  RequestStatus,
} from "@/lib/types/request";

function isValidString(str: any, lower?: number, upper?: number): boolean {
  if (typeof str !== "string" || str.trim() == "") {
    return false;
  }
  if ((lower && str.length < lower) || (upper && str.length > upper)) {
    return false;
  }
  return true;
}

function isValidName(name: string): boolean {
  return isValidString(name, 3, 30);
}

function isValidItemRequested(item: string): boolean {
  return isValidString(item, 2, 100);
}

export function isValidStatus(status: any): boolean {
  return (
    isValidString(status) &&
    Object.values(RequestStatus).includes(status as RequestStatus)
  );
}

export function isValidId(id: any): boolean {
  return typeof id === "string" && id.length > 0;
}

export function validateCreateItemRequest(
  request: any,
): CreateItemRequest | null {
  if (!request.requestorName || !request.itemRequested) {
    return null;
  }
  if (
    !isValidName(request.requestorName) ||
    !isValidItemRequested(request.itemRequested)
  ) {
    return null;
  }
  const newCreateItemRequest: CreateItemRequest = {
    requestorName: request.requestorName,
    itemRequested: request.itemRequested,
  };
  return newCreateItemRequest;
}

export function validateEditStatusRequest(
  request: any,
): EditStatusRequest | null {
  if (!request.id || !request.status) {
    return null;
  }
  if (!isValidId(request.id) || !isValidStatus(request.status)) {
    return null;
  }
  const newEditStatusRequest: EditStatusRequest = {
    id: request.id,
    status: request.status,
  };
  return newEditStatusRequest;
}

function isValidIdArray(ids: any): ids is string[] {
  return (
    Array.isArray(ids) && ids.length > 0 && ids.every((id) => isValidId(id))
  );
}

export function validateBatchEditStatusRequest(
  request: any,
): BatchEditStatusRequest | null {
  if (!request.ids || !request.status) {
    return null;
  }
  if (!isValidIdArray(request.ids) || !isValidStatus(request.status)) {
    return null;
  }
  const newBatchEditRequest: BatchEditStatusRequest = {
    ids: request.ids,
    status: request.status,
  };
  return newBatchEditRequest;
}

export function validateBatchDeleteRequest(
  request: any,
): BatchDeleteRequest | null {
  if (!request.ids) {
    return null;
  }
  if (!isValidIdArray(request.ids)) {
    return null;
  }
  const newBatchDeleteRequest: BatchDeleteRequest = {
    ids: request.ids,
  };
  return newBatchDeleteRequest;
}
