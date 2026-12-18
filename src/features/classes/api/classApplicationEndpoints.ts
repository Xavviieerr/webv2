import { apiSlice } from "@/slice/requestSlice";
import {
	extractClassApplication,
	type ClassApplication,
	type ClassApplicationPayload,
} from "../types";

export const classApplicationEndpoints = apiSlice.injectEndpoints({
	overrideExisting: true,
	endpoints: (builder) => ({
		submitClassApplication: builder.mutation<
			ClassApplication,
			ClassApplicationPayload
		>({
			query: (body) => ({
				url: "/classes/applications",
				method: "POST",
				body,
			}),
			transformResponse: extractClassApplication,
		}),

		getClassApplicationByReference: builder.query<
			ClassApplication,
			string
		>({
			query: (referenceNumber) => ({
				url: `/classes/applications/reference/${encodeURIComponent(
					referenceNumber,
				)}`,
			}),
			transformResponse: extractClassApplication,
		}),
	}),
});

export const {
	useSubmitClassApplicationMutation,
	useGetClassApplicationByReferenceQuery,
	useLazyGetClassApplicationByReferenceQuery,
} = classApplicationEndpoints;
