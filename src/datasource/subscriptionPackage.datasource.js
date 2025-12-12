import SubscriptionPackage from '../models/SubscriptionPackage.model.js';

/**
 * Find subscription package by ID
 */
export const findPackageById = async (packageId) => {
  return await SubscriptionPackage.findById(packageId);
};

/**
 * Find subscription package by name
 */
export const findPackageByName = async (packageName) => {
  return await SubscriptionPackage.findOne({ package: packageName });
};

/**
 * Find all subscription packages
 */
export async function findAllPackages() {
  console.log("[DATASOURCE] findAllPackages() dipanggil");

  const packages = await SubscriptionPackage.find({});
  
  console.log("[DATASOURCE] Result from MongoDB:", packages);

  return packages;
}