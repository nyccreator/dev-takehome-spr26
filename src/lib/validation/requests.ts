/* eslint-disable @typescript-eslint/no-explicit-any */
// ^ disable rules because we are validating anys to make sure it conforms else erroring
import { CreateItemRequest, RequestStatus } from "@/lib/types/request";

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
