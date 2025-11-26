// Funcion para formatear fecha tipo date a dd/mm/aaaa
export const formatDate = (date) => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();

    return `${day}/${month}/${year}`;
}

export const daysSince = (date) => {
    const diff = today - date;
    return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export const daysUntil = (date) => {
    const diff = date - today;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

const today = new Date();
console.log('Hoy es: ',formatDate(today));

const birthday = new Date("2025-5-29");
console.log('Dias desde mi cumple: ',daysSince(birthday));

const nextChristmas = new Date("2025-12-24");
console.log('Dias restantes para navidad: ', daysUntil(nextChristmas));