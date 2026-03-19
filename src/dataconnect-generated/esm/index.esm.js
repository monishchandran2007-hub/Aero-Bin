import { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } from 'firebase/data-connect';

export const connectorConfig = {
  connector: 'example',
  service: 'smart-waste-management',
  location: 'us-central1'
};

export const createNewItemRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateNewItem');
}
createNewItemRef.operationName = 'CreateNewItem';

export function createNewItem(dc) {
  return executeMutation(createNewItemRef(dc));
}

export const getMyItemsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetMyItems');
}
getMyItemsRef.operationName = 'GetMyItems';

export function getMyItems(dc) {
  return executeQuery(getMyItemsRef(dc));
}

export const addItemToCollectionRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AddItemToCollection', inputVars);
}
addItemToCollectionRef.operationName = 'AddItemToCollection';

export function addItemToCollection(dcOrVars, vars) {
  return executeMutation(addItemToCollectionRef(dcOrVars, vars));
}

export const listCollectionsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListCollections');
}
listCollectionsRef.operationName = 'ListCollections';

export function listCollections(dc) {
  return executeQuery(listCollectionsRef(dc));
}

