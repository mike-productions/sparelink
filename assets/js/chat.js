const chats = [
  {
    id: "kirinyaga",
    name: "Kirinyaga Rd Auto Spares",
    initials: "KA",
    type: "seller",
    avatarClass: "",
    preview: "Yes, we have the alternator in stock.",
    time: "2m",
    unread: 2,
    topic: "Toyota Probox 2012 · Alternator",
    requestId: "#SL-2048",
    vehicle: "Toyota Probox 2012",
    part: "Alternator · Engine parts",
    customer: "Wanjiru Kamau",
    location: "Nairobi, Kenya",
    status: "Open",
    response: "Usually replies within 10 minutes",
    updatedAt: 4,
    messages: [
      { kind: "date", text: "Today, December 12" },
      { sender: "them", text: "Hi Wanjiru, I saw your request for a Toyota Probox alternator. We have one available.", time: "10:14 AM" },
      { sender: "me", text: "Thanks! Is it in good condition, and does it come with a warranty?", time: "10:18 AM" },
      { sender: "them", text: "Yes, it has been tested and comes with a 30-day warranty.", time: "10:21 AM" },
      { kind: "quote", title: "Alternator · Toyota Probox 2012", description: "Tested, good condition · 30-day warranty", price: "KSh 2,400", delivery: "Delivery: KSh 300" },
      { sender: "them", text: "Yes, we have the alternator in stock. Let me know if you’d like us to reserve it for you.", time: "10:32 AM" },
    ],
  },
  {
    id: "autohub",
    name: "AutoHub Kenya",
    initials: "AH",
    type: "seller",
    avatarClass: "avatar-blue",
    preview: "I can have it ready this afternoon.",
    time: "18m",
    unread: 1,
    topic: "Mazda Demio 2015 · Fuel pump",
    requestId: "#SL-2047",
    vehicle: "Mazda Demio 2015",
    part: "Fuel pump · Engine parts",
    customer: "Brian Otieno",
    location: "Kiambu, Kenya",
    status: "In progress",
    response: "Usually replies within 20 minutes",
    updatedAt: 3,
    messages: [
      { kind: "date", text: "Today, December 12" },
      { sender: "me", text: "Hello, do you have a fuel pump for a 2015 Mazda Demio?", time: "9:46 AM" },
      { sender: "them", text: "Hi Brian, yes we do. I can have it ready this afternoon.", time: "10:02 AM" },
    ],
  },
  {
    id: "wanjiru",
    name: "Wanjiru Kamau",
    initials: "WK",
    type: "customer",
    avatarClass: "avatar-orange",
    preview: "Thank you for the quick delivery!",
    time: "1h",
    unread: 0,
    topic: "Nissan Note 2010 · Brake pads",
    requestId: "#SL-2046",
    vehicle: "Nissan Note 2010",
    part: "Brake pads · Brakes",
    customer: "Wanjiru Kamau",
    location: "Nakuru, Kenya",
    status: "Completed",
    response: "Customer · Joined this month",
    updatedAt: 2,
    messages: [
      { kind: "date", text: "Yesterday, December 11" },
      { sender: "them", text: "The brake pads arrived this morning. They fit perfectly.", time: "4:12 PM" },
      { sender: "me", text: "Great to hear. Thanks for letting me know!", time: "4:20 PM" },
      { kind: "date", text: "Today, December 12" },
      { sender: "them", text: "Thank you for the quick delivery!", time: "9:05 AM" },
    ],
  },
  {
    id: "metro",
    name: "Metro Spares & Parts",
    initials: "MS",
    type: "seller",
    avatarClass: "avatar-purple",
    preview: "Could you share a photo of the part?",
    time: "3h",
    unread: 0,
    topic: "Toyota Axio 2016 · Starter motor",
    requestId: "#SL-2045",
    vehicle: "Toyota Axio 2016",
    part: "Starter motor · Electrical",
    customer: "David Mwangi",
    location: "Mombasa, Kenya",
    status: "Open",
    response: "Usually replies within 30 minutes",
    updatedAt: 1,
    messages: [
      { kind: "date", text: "Today, December 12" },
      { sender: "them", text: "We may have this starter motor in stock. Could you share a photo of the part?", time: "7:26 AM" },
    ],
  },
];

const layout = document.querySelector(".chat-layout");
const conversationList = document.querySelector("#conversation-list");
const messageArea = document.querySelector("#message-area");
const messageInput = document.querySelector("#message-input");
const messageForm = document.querySelector("#message-form");
const sendButton = document.querySelector("#send-message");
const attachmentInput = document.querySelector("#attachment-input");
const attachmentPreview = document.querySelector("#attachment-preview");
const toast = document.querySelector("#chat-toast");
const newChatDialog = document.querySelector("#new-chat-dialog");
let activeChatId = "kirinyaga";
let activeFilter = "all";
let selectedAttachment = null;
let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 3000);
}

function getActiveChat() {
  return chats.find((chat) => chat.id === activeChatId);
}

function renderConversations() {
  const query = document.querySelector("#conversation-search").value.trim().toLowerCase();
  const filtered = [...chats]
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .filter((chat) => {
      const matchesSearch = `${chat.name} ${chat.topic} ${chat.preview}`.toLowerCase().includes(query);
      const matchesFilter = activeFilter === "all"
        || (activeFilter === "unread" && chat.unread > 0)
        || (activeFilter === "sellers" && chat.type === "seller");
      return matchesSearch && matchesFilter;
    });

  conversationList.replaceChildren();
  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.className = "conversation-list-empty";
    empty.textContent = "No conversations found.";
    conversationList.append(empty);
    return;
  }

  filtered.forEach((chat) => {
    const button = document.createElement("button");
    button.className = `conversation-item${chat.id === activeChatId ? " is-selected" : ""}`;
    button.type = "button";
    button.setAttribute("aria-current", String(chat.id === activeChatId));
    button.addEventListener("click", () => selectChat(chat.id));

    const avatar = document.createElement("span");
    avatar.className = `contact-avatar ${chat.avatarClass}`;
    avatar.textContent = chat.initials;

    const copy = document.createElement("span");
    copy.className = "conversation-copy";
    const topline = document.createElement("span");
    topline.className = "conversation-topline";
    const name = document.createElement("strong");
    name.textContent = chat.name;
    const time = document.createElement("time");
    time.textContent = chat.time;
    topline.append(name, time);
    const preview = document.createElement("span");
    preview.className = "conversation-preview";
    preview.textContent = chat.preview;
    const meta = document.createElement("span");
    meta.className = "conversation-meta";
    const topic = document.createElement("span");
    topic.className = "conversation-topic";
    topic.textContent = chat.topic;
    meta.append(topic);
    if (chat.unread) {
      const unread = document.createElement("span");
      unread.className = "unread-badge";
      unread.textContent = String(chat.unread);
      unread.setAttribute("aria-label", `${chat.unread} unread messages`);
      meta.append(unread);
    }
    copy.append(topline, preview, meta);
    button.append(avatar, copy);
    conversationList.append(button);
  });
}

function appendMessageElement(message, chat) {
  if (message.kind === "date") {
    const divider = document.createElement("div");
    divider.className = "date-divider";
    divider.textContent = message.text;
    messageArea.append(divider);
    return;
  }

  if (message.kind === "quote") {
    const quote = document.createElement("article");
    quote.className = "quote-card";
    const label = document.createElement("span");
    label.textContent = "SELLER QUOTE";
    const title = document.createElement("strong");
    title.textContent = message.title;
    const description = document.createElement("p");
    description.textContent = message.description;
    const footer = document.createElement("div");
    footer.className = "quote-card-footer";
    const price = document.createElement("strong");
    price.textContent = message.price;
    const delivery = document.createElement("span");
    delivery.textContent = message.delivery;
    footer.append(price, delivery);
    quote.append(label, title, description, footer);
    messageArea.append(quote);
    return;
  }

  const mine = message.sender === "me";
  const row = document.createElement("div");
  row.className = `message-row${mine ? " is-mine" : ""}`;
  if (!mine) {
    const avatar = document.createElement("span");
    avatar.className = `message-avatar ${chat.avatarClass}`;
    avatar.textContent = chat.initials;
    row.append(avatar);
  }

  const content = document.createElement("div");
  content.className = "message-content";
  if (!mine) {
    const sender = document.createElement("span");
    sender.className = "message-sender";
    sender.textContent = chat.name;
    content.append(sender);
  }
  const bubble = document.createElement("div");
  bubble.className = "message-bubble";
  if (message.text) {
    const text = document.createElement("span");
    text.textContent = message.text;
    bubble.append(text);
  }
  if (message.attachment) {
    const attachment = document.createElement("span");
    attachment.className = "message-attachment";
    attachment.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m20.5 11.5-8.8 8.8a6 6 0 0 1-8.5-8.5l9.1-9.1a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5"/></svg>';
    const filename = document.createElement("span");
    filename.textContent = message.attachment;
    attachment.append(filename);
    bubble.append(attachment);
  }
  content.append(bubble);
  const meta = document.createElement("span");
  meta.className = "message-meta";
  const time = document.createElement("time");
  time.textContent = message.time;
  meta.append(time);
  if (mine) {
    const read = document.createElement("span");
    read.className = "read-check";
    read.setAttribute("aria-label", "Local demo message");
    read.textContent = "✓";
    meta.append(read);
  }
  content.append(meta);
  row.append(content);
  messageArea.append(row);
}

function renderMessages(chat) {
  messageArea.replaceChildren();
  chat.messages.forEach((message) => appendMessageElement(message, chat));
  messageArea.scrollTop = messageArea.scrollHeight;
}

function renderChatDetails(chat) {
  const contactAvatar = document.querySelector("#contact-avatar");
  contactAvatar.className = `contact-avatar ${chat.avatarClass}`;
  contactAvatar.textContent = chat.initials;
  document.querySelector("#contact-name").textContent = chat.name;
  document.querySelector("#contact-subtitle").textContent = `${chat.type === "seller" ? "Seller" : "Customer"} · ${chat.response}`;
  document.querySelector("#context-title").textContent = chat.topic;
  document.querySelector("#context-status").textContent = chat.requestId ? `${chat.status} request` : "General chat";
  document.querySelector("#request-id").textContent = chat.requestId || "—";
  document.querySelector("#details-vehicle").textContent = chat.vehicle || "No linked vehicle";
  document.querySelector("#details-part").textContent = chat.part || chat.topic;
  document.querySelector("#details-customer").textContent = chat.customer || chat.name;
  document.querySelector("#details-location").textContent = chat.location || "Not provided";
  document.querySelector("#details-status").textContent = chat.status || "General";
  document.querySelector("#contact-type").textContent = chat.type === "seller" ? "Verified seller" : "SpareLink customer";
  document.querySelector("#response-time").textContent = chat.response;
  document.querySelector(".request-context > a").hidden = !chat.requestId;
}

function updateUnreadCounts() {
  document.querySelector("#all-count").textContent = String(chats.length);
  document.querySelector("#unread-count").textContent = String(chats.reduce((total, chat) => total + chat.unread, 0));
}

function selectChat(id) {
  const chat = chats.find((item) => item.id === id);
  if (!chat) return;
  activeChatId = id;
  chat.unread = 0;
  renderConversations();
  renderChatDetails(chat);
  renderMessages(chat);
  updateUnreadCounts();
  layout.dataset.mobileView = "conversation";
  messageInput.focus();
}

document.querySelectorAll(".filter-chip").forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-chip").forEach((filter) => {
      const selected = filter === button;
      filter.classList.toggle("is-active", selected);
      filter.setAttribute("aria-pressed", String(selected));
    });
    renderConversations();
  });
});

document.querySelector("#conversation-search").addEventListener("input", renderConversations);
document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.querySelector("#conversation-search").focus();
  }
});

function updateComposer() {
  const length = messageInput.value.length;
  document.querySelector("#message-count").textContent = `${length} / 2000`;
  sendButton.disabled = !messageInput.value.trim() && !selectedAttachment;
  messageInput.style.height = "auto";
  messageInput.style.height = `${Math.min(messageInput.scrollHeight, 100)}px`;
}

messageInput.addEventListener("input", updateComposer);
messageInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    if (!sendButton.disabled) messageForm.requestSubmit();
  }
});

document.querySelector("#attach-file").addEventListener("click", () => attachmentInput.click());
attachmentInput.addEventListener("change", () => {
  [selectedAttachment] = attachmentInput.files;
  if (!selectedAttachment) return;
  attachmentPreview.replaceChildren();
  const filename = document.createElement("span");
  filename.textContent = selectedAttachment.name;
  const remove = document.createElement("button");
  remove.className = "remove-attachment";
  remove.type = "button";
  remove.setAttribute("aria-label", "Remove attachment");
  remove.textContent = "×";
  remove.addEventListener("click", () => {
    selectedAttachment = null;
    attachmentInput.value = "";
    attachmentPreview.hidden = true;
    updateComposer();
  });
  attachmentPreview.append(filename, remove);
  attachmentPreview.hidden = false;
  updateComposer();
});

messageForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = messageInput.value.trim();
  if (!text && !selectedAttachment) return;
  const chat = getActiveChat();
  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  chat.messages.push({ sender: "me", text, attachment: selectedAttachment?.name, time });
  chat.preview = selectedAttachment ? `Attachment: ${selectedAttachment.name}` : text;
  chat.time = "now";
  chat.updatedAt = Date.now();
  selectedAttachment = null;
  attachmentInput.value = "";
  attachmentPreview.hidden = true;
  messageInput.value = "";
  updateComposer();
  renderMessages(chat);
  renderConversations();
  updateUnreadCounts();
});

document.querySelector("#new-chat").addEventListener("click", () => newChatDialog.showModal());
document.querySelector(".dialog-close").addEventListener("click", () => newChatDialog.close());
document.querySelector("#new-chat-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  const data = new FormData(event.currentTarget);
  const name = data.get("name").trim();
  const chat = {
    id: `chat-${Date.now()}`,
    name,
    initials: name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase(),
    type: data.get("type"),
    avatarClass: data.get("type") === "seller" ? "avatar-blue" : "avatar-orange",
    preview: "Conversation started",
    time: "now",
    unread: 0,
    topic: data.get("topic").trim() || "New conversation",
    response: "New conversation",
    updatedAt: Date.now(),
    messages: [{ kind: "date", text: "Today" }],
  };
  chats.unshift(chat);
  event.currentTarget.reset();
  newChatDialog.close();
  selectChat(chat.id);
  showToast(`Chat started with ${name}. Messages are only saved in this demo.`);
});

document.querySelector("#back-to-inbox").addEventListener("click", () => {
  layout.dataset.mobileView = "inbox";
});
document.querySelector("#call-contact").addEventListener("click", () => showToast("Calling will be available when contact services are connected."));
document.querySelector("#conversation-menu").addEventListener("click", () => showToast("Conversation options are coming soon."));
document.querySelector("#close-details").addEventListener("click", () => showToast("Request details are shown in this panel."));

renderConversations();
renderChatDetails(getActiveChat());
renderMessages(getActiveChat());
updateUnreadCounts();
