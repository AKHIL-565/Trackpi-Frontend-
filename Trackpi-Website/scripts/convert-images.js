import imagemin from 'imagemin';
import imageminWebp from 'imagemin-webp';
import imageminPngquant from 'imagemin-pngquant';
import imageminMozjpeg from 'imagemin-mozjpeg';

(async () => {
    await imagemin(['public/assets/images/*.{jpg,png}'], {
        destination: 'public/assets/images/',
        plugins: [
            imageminWebp({ quality: 80 }),
            imageminMozjpeg({ quality: 80 }),
            imageminPngquant({ quality: [0.6, 0.8] })
        ]
    });
    console.log('Images converted to WebP!');
})();
