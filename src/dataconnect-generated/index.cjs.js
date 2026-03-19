const { queryRef, executeQuery, mutationRef, executeMutation, validateArgs } = require('firebase/data-connect');

const connectorConfig = {
  connector: 'example',
  service: 'smart-waste-management',
  location: 'us-central1'
};
exports.connectorConfig = connectorConfig;

const createNewItemRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'CreateNewItem');
}
createNewItemRef.operationName = 'CreateNewItem';
exports.createNewItemRef = createNewItemRef;

exports.createNewItem = function createNewItem(dc) {
  return executeMutation(createNewItemRef(dc));
};

const getMyItemsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'GetMyItems');
}
getMyItemsRef.operationName = 'GetMyItems';
exports.getMyItemsRef = getMyItemsRef;

exports.getMyItems = function getMyItems(dc) {
  return executeQuery(getMyItemsRef(dc));
};

const addItemToCollectionRef = (dcOrVars, vars) => {
  const { dc: dcInstance, vars: inputVars} = validateArgs(connectorConfig, dcOrVars, vars, true);
  dcInstance._useGeneratedSdk();
  return mutationRef(dcInstance, 'AddItemToCollection', inputVars);
}
addItemToCollectionRef.operationName = 'AddItemToCollection';
exports.addItemToCollectionRef = addItemToCollectionRef;

exports.addItemToCollection = function addItemToCollection(dcOrVars, vars) {
  return executeMutation(addItemToCollectionRef(dcOrVars, vars));
};

const listCollectionsRef = (dc) => {
  const { dc: dcInstance} = validateArgs(connectorConfig, dc, undefined);
  dcInstance._useGeneratedSdk();
  return queryRef(dcInstance, 'ListCollections');
}
listCollectionsRef.operationName = 'ListCollections';
exports.listCollectionsRef = listCollectionsRef;

exports.listCollections = function listCollections(dc) {
  return executeQuery(listCollectionsRef(dc));
};
