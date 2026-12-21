const tierLabels = {
  basic: 'customers.tiers.basic',
  silver: 'customers.tiers.silver',
  gold: 'customers.tiers.gold',
}

export const getCustomerTierLabel = (tier, t) =>
  t(tierLabels[tier] || tierLabels.basic)