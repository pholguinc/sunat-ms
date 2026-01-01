// utils/date-utils.ts
export const getCurrentIssueDateTime = (): {
  issuedate: string;
  issuetime: string;
} => {
  const now = new Date();

  const issuedate = now.toISOString().split('T')[0]; // "YYYY-MM-DD"
  const issuetime = now.toISOString().split('T')[1].split('.')[0]; // "HH:MM:SS"

  return { issuedate, issuetime };
};
