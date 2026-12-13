import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { memberPhonesVisible, withoutMemberPhones } from "./member-phones.ts";

describe("memberPhonesVisible", () => {
  it("stays hidden unless the flag is the string true", () => {
    assert.equal(memberPhonesVisible(undefined), false);
    assert.equal(memberPhonesVisible(""), false);
    assert.equal(memberPhonesVisible("false"), false);
    assert.equal(memberPhonesVisible("true"), true);
  });
});

describe("withoutMemberPhones", () => {
  it("clears every contact number and leaves the rest", () => {
    const cluster = withoutMemberPhones({
      name: "Automotriz",
      contacts: [
        { name: "Ana", phone: "222 111 2233", email: "ana@example.com" },
        { name: "Luis", phone: "", email: "luis@example.com" },
      ],
    });

    assert.deepEqual(
      cluster.contacts.map((contact) => contact.phone),
      ["", ""],
    );
    assert.equal(cluster.contacts[0].email, "ana@example.com");
    assert.equal(cluster.name, "Automotriz");
  });
});
