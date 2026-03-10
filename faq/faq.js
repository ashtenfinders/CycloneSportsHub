const dataPath = "../data/data.json";

async function loadFaqData() {
    try {
        const response = await fetch(dataPath);
        const data = await response.json();

        renderFaq(data.faq);
    } catch (error) {
        console.error("Error loading FAQ data:", error);
    }
}

function renderFaq(faqItems) {
    const faqAccordion = document.getElementById("faqAccordion");
    faqAccordion.innerHTML = "";

    faqItems.forEach((item, index) => {
        const accordionItem = document.createElement("div");
        accordionItem.className = "accordion-item faq-item";

        accordionItem.innerHTML = `
            <h2 class="accordion-header" id="heading${index}">
                <button
                    class="accordion-button ${index !== 0 ? "collapsed" : ""}"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#collapse${index}"
                    aria-expanded="${index === 0 ? "true" : "false"}"
                    aria-controls="collapse${index}"
                >
                    ${item.question}
                </button>
            </h2>
            <div
                id="collapse${index}"
                class="accordion-collapse collapse ${index === 0 ? "show" : ""}"
                aria-labelledby="heading${index}"
                data-bs-parent="#faqAccordion"
            >
                <div class="accordion-body">
                    ${item.answer}
                </div>
            </div>
        `;

        faqAccordion.appendChild(accordionItem);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    loadFaqData();
});