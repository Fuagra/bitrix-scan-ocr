/**
 * Пример клиентского вызова внешнего OCR-сервиса.
 *
 * Загруженный скан отправляется multipart-запросом на OCR API.
 * Ответ (JSON с координатами и текстом блоков) сохраняется в элемент
 * инфоблока через POST /local/ajax/json_result.php (параметры: id, json).
 *
 * ВНИМАНИЕ: значения URL, токена и идентификаторов — плейсхолдеры.
 * Подставьте адрес своего OCR-сервиса и полученный у него токен.
 */

const OCR_API_URL = 'https://ocr.example.com/api/recognize';   // адрес OCR API
const OCR_API_TOKEN = 'YOUR_API_TOKEN';                        // токен авторизации

async function sendToOcr(fileInput, elementProps, elementId) {
    const formData = new FormData();
    formData.append('file', fileInput.files[0]);
    formData.append('archive_id', elementProps.ARCHIVE);   // ID архива
    formData.append('fond_id', elementProps.FOND);         // номер фонда
    formData.append('inventory_id', elementProps.OPIS);    // номер описи
    formData.append('file_id', elementProps.FILE_ID);      // ID файла в системе
    formData.append('page', '1');                          // номер страницы
    formData.append('year', elementProps.GOD);             // год документа
    formData.append('document_type', elementProps.VID);    // вид документа
    formData.append('parish', elementProps.PRIHOD);        // приход
    formData.append('county_id', elementProps.UEZD);       // уезд
    formData.append('province_id', elementProps.GUBERNIYA);// губерния

    const response = await fetch(OCR_API_URL, {
        method: 'POST',
        headers: { Auth: OCR_API_TOKEN },
        body: formData
    });

    if (!response.ok) {
        throw new Error('OCR API error: ' + response.status);
    }

    const ocrResult = await response.json(); // формат — см. ocr-result.sample.json

    // сохраняем «сырой» результат как эталон в PREVIEW_TEXT элемента
    await fetch('/local/ajax/json_result.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
            id: elementId,
            json: JSON.stringify(ocrResult)
        })
    });
}
