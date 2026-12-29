import { Body, Html, Text, render, toPlainText } from "react-email";

const email = (
  <Html lang="en">
    <Body>
      <Text>Rally email rendering works.</Text>
    </Body>
  </Html>
);

const html = await render(email);
const text = toPlainText(html);

console.log("HTML:");
console.log(html);

console.log("\nPlain text:");
console.log(text);