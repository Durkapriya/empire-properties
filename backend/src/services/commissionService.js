/**
 * Calculates commission owed to an employee for a sold property.
 * `rules` come from /settings/company.commissionRules, e.g.:
 *   { salesEmployee: 1.5, teamLeader: 0.5 } // percentages
 */
function calculateCommission(salePrice, rules = { salesEmployee: 1.5, teamLeader: 0.5 }) {
  const employeeCommission = (salePrice * rules.salesEmployee) / 100;
  const teamLeaderCommission = (salePrice * rules.teamLeader) / 100;
  return {
    employeeCommission: Math.round(employeeCommission),
    teamLeaderCommission: Math.round(teamLeaderCommission),
    total: Math.round(employeeCommission + teamLeaderCommission),
  };
}

module.exports = { calculateCommission };
