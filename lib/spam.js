// Recognises contact form robots. Deliberately strict about patterns that real
// people do not produce, so genuine messages are not lost.

// "SdeWVCONwMpDvs": capitals keep appearing in the middle of one word.
const isRandomWord = (word) => word.length >= 10 && (word.match(/\p{Ll}\p{Lu}/gu) || []).length >= 3;

// "pa.tr.i.ci.a.b8@gmail.com": Gmail ignores dots, so robots add many of them
// to make one address look like hundreds.
const isDottedGmail = (email) => {
  const [user, domain = ""] = email.toLowerCase().split("@");
  return /^(gmail|googlemail)\.com$/.test(domain) && user.split(".").length > 5;
};

// Invisible checks: people never see the trap field, and need a few seconds to
// write. Robots that post straight to the server send neither value correctly.
export const isRobot = ({ trap, seconds }) => Boolean(trap) || !(Number(seconds) >= 3);

export const looksLikeSpam = ({ name, email, message }) =>
  name.split(/\s+/).some(isRandomWord) || (!/\s/.test(message) && isRandomWord(message)) || isDottedGmail(email);
