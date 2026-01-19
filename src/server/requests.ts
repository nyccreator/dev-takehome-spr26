/* eslint-disable @typescript-eslint/no-explicit-any */
// ^ disable rules because we are validating anys to make sure it conforms else erroring
import { getDatabaseConnection } from "@/db/mongodb";
import { PAGINATION_PAGE_SIZE } from "@/lib/constants/config";
import { InvalidInputError } from "@/lib/errors/inputExceptions";
import { ItemRequest, RequestStatus } from "@/lib/types/request";
import {
  isValidStatus,
  validateCreateItemRequest,
} from "@/lib/validation/requests";

export async function getItemRequests(
  status: string | null,
  page: number,
): Promise<ItemRequest[]> {
  const requests = await getDatabaseConnection();
  const query: { status?: string } = {};
  if (status && isValidStatus(status)) {
    query.status = status;
  }
  const itemRequests = await requests
    .find(query)
    .sort({ createdDate: -1 })
    .skip((page - 1) * PAGINATION_PAGE_SIZE)
    .limit(PAGINATION_PAGE_SIZE)
    .toArray();
  return itemRequests as ItemRequest[];
}

export async function createNewRequest(request: any): Promise<ItemRequest> {
  const validatedRequest = validateCreateItemRequest(request);
  if (!validatedRequest) {
    throw new InvalidInputError("created item request");
  }
  const requests = await getDatabaseConnection();
  const date = new Date();
  const newRequest = {
    requestorName: validatedRequest.requestorName,
    itemRequested: validatedRequest.itemRequested,
    createdDate: date,
    lastEditedDate: date,
    status: RequestStatus.PENDING,
  };
  const result = await requests.insertOne(newRequest);
  return { _id: result.insertedId, ...newRequest } as ItemRequest;
}
