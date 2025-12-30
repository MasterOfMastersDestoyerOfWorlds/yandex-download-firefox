import images from './LaurenPhilips.json' with { type: "json" };
import imgConvert from 'image-convert';

for(const image of images){
console.log(image.value);
imgConvert.fromURL({
    url:image.value,
    quality: 100,
    output_format:'png',
    size: "original",
},function(err,res,file){
    if(!err)
    {
        console.log(res);//img buffer
        console.log(file);
    }else{
        console.log(err);
    }
})
}