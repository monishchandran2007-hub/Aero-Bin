import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface AddItemToCollectionData {
  collectionItem_insert: CollectionItem_Key;
}

export interface AddItemToCollectionVariables {
  collectionId: UUIDString;
  itemId: UUIDString;
}

export interface CollectionItem_Key {
  itemId: UUIDString;
  collectionId: UUIDString;
  __typename?: 'CollectionItem_Key';
}

export interface Collection_Key {
  id: UUIDString;
  __typename?: 'Collection_Key';
}

export interface CreateNewItemData {
  item_insert: Item_Key;
}

export interface CustomField_Key {
  id: UUIDString;
  __typename?: 'CustomField_Key';
}

export interface GetMyItemsData {
  items: ({
    id: UUIDString;
    name: string;
    description?: string | null;
    createdAt: TimestampString;
  } & Item_Key)[];
}

export interface Image_Key {
  id: UUIDString;
  __typename?: 'Image_Key';
}

export interface Item_Key {
  id: UUIDString;
  __typename?: 'Item_Key';
}

export interface ListCollectionsData {
  collections: ({
    id: UUIDString;
    name: string;
    description?: string | null;
  } & Collection_Key)[];
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateNewItemRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateNewItemData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateNewItemData, undefined>;
  operationName: string;
}
export const createNewItemRef: CreateNewItemRef;

export function createNewItem(): MutationPromise<CreateNewItemData, undefined>;
export function createNewItem(dc: DataConnect): MutationPromise<CreateNewItemData, undefined>;

interface GetMyItemsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetMyItemsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetMyItemsData, undefined>;
  operationName: string;
}
export const getMyItemsRef: GetMyItemsRef;

export function getMyItems(): QueryPromise<GetMyItemsData, undefined>;
export function getMyItems(dc: DataConnect): QueryPromise<GetMyItemsData, undefined>;

interface AddItemToCollectionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddItemToCollectionVariables): MutationRef<AddItemToCollectionData, AddItemToCollectionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AddItemToCollectionVariables): MutationRef<AddItemToCollectionData, AddItemToCollectionVariables>;
  operationName: string;
}
export const addItemToCollectionRef: AddItemToCollectionRef;

export function addItemToCollection(vars: AddItemToCollectionVariables): MutationPromise<AddItemToCollectionData, AddItemToCollectionVariables>;
export function addItemToCollection(dc: DataConnect, vars: AddItemToCollectionVariables): MutationPromise<AddItemToCollectionData, AddItemToCollectionVariables>;

interface ListCollectionsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListCollectionsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListCollectionsData, undefined>;
  operationName: string;
}
export const listCollectionsRef: ListCollectionsRef;

export function listCollections(): QueryPromise<ListCollectionsData, undefined>;
export function listCollections(dc: DataConnect): QueryPromise<ListCollectionsData, undefined>;

