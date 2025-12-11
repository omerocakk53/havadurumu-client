export const capitalizeCity = (cityName) => {
    if (!cityName) return '';
    // Türkçe karakter desteği ile büyütme
    return cityName.toLocaleUpperCase('tr-TR');
};

export const formatDegree = (degree) => {
    if (degree === null || degree === undefined) return '-';
    return `${Math.round(parseFloat(degree))}°`;
};

export const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('tr-TR', options);
};