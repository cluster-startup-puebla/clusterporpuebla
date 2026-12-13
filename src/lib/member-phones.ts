export function memberPhonesVisible(value: string | undefined): boolean {
  return value === "true";
}

export function withoutMemberPhones<T extends { contacts: { phone: string }[] }>(cluster: T): T {
  return {
    ...cluster,
    contacts: cluster.contacts.map((contact) => ({ ...contact, phone: "" })),
  };
}
