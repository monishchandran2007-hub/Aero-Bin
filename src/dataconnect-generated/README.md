# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetMyItems*](#getmyitems)
  - [*ListCollections*](#listcollections)
- [**Mutations**](#mutations)
  - [*CreateNewItem*](#createnewitem)
  - [*AddItemToCollection*](#additemtocollection)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetMyItems
You can execute the `GetMyItems` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getMyItems(): QueryPromise<GetMyItemsData, undefined>;

interface GetMyItemsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetMyItemsData, undefined>;
}
export const getMyItemsRef: GetMyItemsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getMyItems(dc: DataConnect): QueryPromise<GetMyItemsData, undefined>;

interface GetMyItemsRef {
  ...
  (dc: DataConnect): QueryRef<GetMyItemsData, undefined>;
}
export const getMyItemsRef: GetMyItemsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getMyItemsRef:
```typescript
const name = getMyItemsRef.operationName;
console.log(name);
```

### Variables
The `GetMyItems` query has no variables.
### Return Type
Recall that executing the `GetMyItems` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetMyItemsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetMyItemsData {
  items: ({
    id: UUIDString;
    name: string;
    description?: string | null;
    createdAt: TimestampString;
  } & Item_Key)[];
}
```
### Using `GetMyItems`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getMyItems } from '@dataconnect/generated';


// Call the `getMyItems()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getMyItems();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getMyItems(dataConnect);

console.log(data.items);

// Or, you can use the `Promise` API.
getMyItems().then((response) => {
  const data = response.data;
  console.log(data.items);
});
```

### Using `GetMyItems`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getMyItemsRef } from '@dataconnect/generated';


// Call the `getMyItemsRef()` function to get a reference to the query.
const ref = getMyItemsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getMyItemsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.items);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.items);
});
```

## ListCollections
You can execute the `ListCollections` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listCollections(): QueryPromise<ListCollectionsData, undefined>;

interface ListCollectionsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListCollectionsData, undefined>;
}
export const listCollectionsRef: ListCollectionsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listCollections(dc: DataConnect): QueryPromise<ListCollectionsData, undefined>;

interface ListCollectionsRef {
  ...
  (dc: DataConnect): QueryRef<ListCollectionsData, undefined>;
}
export const listCollectionsRef: ListCollectionsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listCollectionsRef:
```typescript
const name = listCollectionsRef.operationName;
console.log(name);
```

### Variables
The `ListCollections` query has no variables.
### Return Type
Recall that executing the `ListCollections` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListCollectionsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListCollectionsData {
  collections: ({
    id: UUIDString;
    name: string;
    description?: string | null;
  } & Collection_Key)[];
}
```
### Using `ListCollections`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listCollections } from '@dataconnect/generated';


// Call the `listCollections()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listCollections();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listCollections(dataConnect);

console.log(data.collections);

// Or, you can use the `Promise` API.
listCollections().then((response) => {
  const data = response.data;
  console.log(data.collections);
});
```

### Using `ListCollections`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listCollectionsRef } from '@dataconnect/generated';


// Call the `listCollectionsRef()` function to get a reference to the query.
const ref = listCollectionsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listCollectionsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.collections);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.collections);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateNewItem
You can execute the `CreateNewItem` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createNewItem(): MutationPromise<CreateNewItemData, undefined>;

interface CreateNewItemRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateNewItemData, undefined>;
}
export const createNewItemRef: CreateNewItemRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createNewItem(dc: DataConnect): MutationPromise<CreateNewItemData, undefined>;

interface CreateNewItemRef {
  ...
  (dc: DataConnect): MutationRef<CreateNewItemData, undefined>;
}
export const createNewItemRef: CreateNewItemRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createNewItemRef:
```typescript
const name = createNewItemRef.operationName;
console.log(name);
```

### Variables
The `CreateNewItem` mutation has no variables.
### Return Type
Recall that executing the `CreateNewItem` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateNewItemData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateNewItemData {
  item_insert: Item_Key;
}
```
### Using `CreateNewItem`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createNewItem } from '@dataconnect/generated';


// Call the `createNewItem()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createNewItem();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createNewItem(dataConnect);

console.log(data.item_insert);

// Or, you can use the `Promise` API.
createNewItem().then((response) => {
  const data = response.data;
  console.log(data.item_insert);
});
```

### Using `CreateNewItem`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createNewItemRef } from '@dataconnect/generated';


// Call the `createNewItemRef()` function to get a reference to the mutation.
const ref = createNewItemRef();

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createNewItemRef(dataConnect);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.item_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.item_insert);
});
```

## AddItemToCollection
You can execute the `AddItemToCollection` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
addItemToCollection(vars: AddItemToCollectionVariables): MutationPromise<AddItemToCollectionData, AddItemToCollectionVariables>;

interface AddItemToCollectionRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddItemToCollectionVariables): MutationRef<AddItemToCollectionData, AddItemToCollectionVariables>;
}
export const addItemToCollectionRef: AddItemToCollectionRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
addItemToCollection(dc: DataConnect, vars: AddItemToCollectionVariables): MutationPromise<AddItemToCollectionData, AddItemToCollectionVariables>;

interface AddItemToCollectionRef {
  ...
  (dc: DataConnect, vars: AddItemToCollectionVariables): MutationRef<AddItemToCollectionData, AddItemToCollectionVariables>;
}
export const addItemToCollectionRef: AddItemToCollectionRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the addItemToCollectionRef:
```typescript
const name = addItemToCollectionRef.operationName;
console.log(name);
```

### Variables
The `AddItemToCollection` mutation requires an argument of type `AddItemToCollectionVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface AddItemToCollectionVariables {
  collectionId: UUIDString;
  itemId: UUIDString;
}
```
### Return Type
Recall that executing the `AddItemToCollection` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AddItemToCollectionData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AddItemToCollectionData {
  collectionItem_insert: CollectionItem_Key;
}
```
### Using `AddItemToCollection`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, addItemToCollection, AddItemToCollectionVariables } from '@dataconnect/generated';

// The `AddItemToCollection` mutation requires an argument of type `AddItemToCollectionVariables`:
const addItemToCollectionVars: AddItemToCollectionVariables = {
  collectionId: ..., 
  itemId: ..., 
};

// Call the `addItemToCollection()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await addItemToCollection(addItemToCollectionVars);
// Variables can be defined inline as well.
const { data } = await addItemToCollection({ collectionId: ..., itemId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await addItemToCollection(dataConnect, addItemToCollectionVars);

console.log(data.collectionItem_insert);

// Or, you can use the `Promise` API.
addItemToCollection(addItemToCollectionVars).then((response) => {
  const data = response.data;
  console.log(data.collectionItem_insert);
});
```

### Using `AddItemToCollection`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, addItemToCollectionRef, AddItemToCollectionVariables } from '@dataconnect/generated';

// The `AddItemToCollection` mutation requires an argument of type `AddItemToCollectionVariables`:
const addItemToCollectionVars: AddItemToCollectionVariables = {
  collectionId: ..., 
  itemId: ..., 
};

// Call the `addItemToCollectionRef()` function to get a reference to the mutation.
const ref = addItemToCollectionRef(addItemToCollectionVars);
// Variables can be defined inline as well.
const ref = addItemToCollectionRef({ collectionId: ..., itemId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = addItemToCollectionRef(dataConnect, addItemToCollectionVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.collectionItem_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.collectionItem_insert);
});
```

