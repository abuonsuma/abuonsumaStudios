// CONTACT DETAILS
const CONTACT = {
  phone: "053 933 2287",
  whatsapp: "wa.me/233539332287",
  email: "info@abuonsumastudios.com",
  social: "@abuonsuma",
  store: "abuonsumastudios.stores",
};

const $ = (id) => document.getElementById(id);

for (const [id, value] of [
  ["c-phone", CONTACT.phone],
  ["c-wa", CONTACT.phone],
  ["c-email", CONTACT.email],
  ["c-social", CONTACT.social],
  ["c-store", CONTACT.store],
]) {
  $(id).textContent = value;
}

$("yr").textContent = new Date().getFullYear();

function buildMessage() {
  const services = [...document.querySelectorAll(".chips input:checked")].map(
    (el) => el.value
  );
  const name = $("name").value.trim();
  const job = $("job").value.trim();

  if (!services.length && !job) return "";

  return (
    "Hello Abuonsuma Studios, I would like a quote." +
    (services.length ? "\nServices: " + services.join(", ") : "") +
    (job ? "\nJob: " + job : "") +
    (name ? "\nName: " + name : "")
  );
}

function syncQuoteActions() {
  const message = buildMessage();
  const waLink = $("wa");

  waLink.hidden = !(CONTACT.whatsapp && message);
  if (!waLink.hidden) {
    waLink.href =
      "https://wa.me/233539332287" +
      CONTACT.whatsapp +
      "?text=" +
      encodeURIComponent(message);
  }

  if (!$("preview").hidden) {
    $("preview").textContent = message;
  }
}

$("form").addEventListener("input", () => {
  $("status").textContent = "";
  syncQuoteActions();
});

$("form").addEventListener("submit", (event) => {
  event.preventDefault();
  const message = buildMessage();

  if (!message) {
    $("status").textContent = "Pick a service or describe the job first.";
    return;
  }

  $("preview").textContent = message;
  $("preview").hidden = false;

  const fallback = () => {
    $("status").textContent =
      "Select the text below and copy it, then send it to us.";
  };

  try {
    navigator.clipboard.writeText(message).then(() => {
      $("status").textContent = "Copied. Now paste it into a message to us.";
    }, fallback);
  } catch {
    fallback();
  }
});
