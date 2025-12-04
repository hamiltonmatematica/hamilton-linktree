export const generateAndDownloadVCard = () => {
  // VCard 3.0 format
  const vcardContent = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'FN;CHARSET=UTF-8:Hamilton Vinícius',
    'N;CHARSET=UTF-8:Vinícius;Hamilton;;;',
    'TEL;TYPE=CELL,VOICE:+5538991538392',
    'TITLE;CHARSET=UTF-8:Mentor, Professor e Especialista em IA e Tráfego Pago',
    'ORG;CHARSET=UTF-8:Mundo do Brother',
    'URL:https://mundodobrother.com.br/',
    'EMAIL;TYPE=WORK:hamilton.vinicius@gmail.com',
    'END:VCARD'
  ].join('\n');

  const blob = new Blob([vcardContent], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'Hamilton_Vinicius.vcf');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
