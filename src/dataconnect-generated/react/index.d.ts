import { CreateNewItemData, GetMyItemsData, AddItemToCollectionData, AddItemToCollectionVariables, ListCollectionsData } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateNewItem(options?: useDataConnectMutationOptions<CreateNewItemData, FirebaseError, void>): UseDataConnectMutationResult<CreateNewItemData, undefined>;
export function useCreateNewItem(dc: DataConnect, options?: useDataConnectMutationOptions<CreateNewItemData, FirebaseError, void>): UseDataConnectMutationResult<CreateNewItemData, undefined>;

export function useGetMyItems(options?: useDataConnectQueryOptions<GetMyItemsData>): UseDataConnectQueryResult<GetMyItemsData, undefined>;
export function useGetMyItems(dc: DataConnect, options?: useDataConnectQueryOptions<GetMyItemsData>): UseDataConnectQueryResult<GetMyItemsData, undefined>;

export function useAddItemToCollection(options?: useDataConnectMutationOptions<AddItemToCollectionData, FirebaseError, AddItemToCollectionVariables>): UseDataConnectMutationResult<AddItemToCollectionData, AddItemToCollectionVariables>;
export function useAddItemToCollection(dc: DataConnect, options?: useDataConnectMutationOptions<AddItemToCollectionData, FirebaseError, AddItemToCollectionVariables>): UseDataConnectMutationResult<AddItemToCollectionData, AddItemToCollectionVariables>;

export function useListCollections(options?: useDataConnectQueryOptions<ListCollectionsData>): UseDataConnectQueryResult<ListCollectionsData, undefined>;
export function useListCollections(dc: DataConnect, options?: useDataConnectQueryOptions<ListCollectionsData>): UseDataConnectQueryResult<ListCollectionsData, undefined>;
