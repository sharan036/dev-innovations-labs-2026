export type CertificateArtwork = Readonly<{blob:Blob;url:string;width:number;height:number}>;

export async function makeCertificateArtwork(file:File,qrUrl:string):Promise<CertificateArtwork> {
  if(!file.size||file.size>10*1024*1024||!['image/png','image/jpeg'].includes(file.type)) throw Error('Choose a PNG or JPEG up to 10 MB.');
  const template=await createImageBitmap(file);
  try {
    const {width,height}=template;
    if(width*height>16_000_000||width<200||height<200) throw Error('Invalid template dimensions.');
    const qr=await createImageBitmap(await (await fetch(qrUrl)).blob());
    try {
      const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
      const ctx=canvas.getContext('2d');if(!ctx) throw Error('Image export unavailable.');
      ctx.drawImage(template,0,0);
      const short=Math.min(width,height),size=Math.min(Math.floor(short*.48),Math.max(128,Math.floor(short*.18))),pad=Math.max(12,Math.floor(size*.15));
      ctx.imageSmoothingEnabled=false;
      ctx.drawImage(qr,width-size-pad,height-size-pad,size,size);
      const blob=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('Image export unavailable.')),'image/png'));
      return {blob,url:URL.createObjectURL(blob),width,height};
    } finally{qr.close();}
  } finally{template.close();}
}

export async function certificatePdf(artwork:CertificateArtwork):Promise<Blob> {
  // Load PDF generation only when needed. Preserve the original aspect ratio.
  const {jsPDF}=await import('jspdf');
  const scale=Math.min(842/Math.max(artwork.width,artwork.height),.75);
  const width=artwork.width*scale,height=artwork.height*scale;
  const pdf=new jsPDF({orientation:width>=height?'landscape':'portrait',unit:'pt',format:[width,height],compress:true});
  pdf.addImage(new Uint8Array(await artwork.blob.arrayBuffer()),'PNG',0,0,width,height);
  return pdf.output('blob');
}

export function downloadCertificate(blob:Blob,filename:string) {
  const url=URL.createObjectURL(blob);
  const anchor=document.createElement('a');anchor.href=url;anchor.download=filename;anchor.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
