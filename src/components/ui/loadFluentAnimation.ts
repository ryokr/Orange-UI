import lottie from 'lottie-web/build/player/lottie_light'
import { createFluentLottieData, type LottiePreset } from './lottieFluent.js'

export function loadFluentAnimation(container: HTMLElement, path: string, preset: LottiePreset) {
   return lottie.loadAnimation({
      container,
      renderer: 'svg',
      loop: false,
      autoplay: false,
      animationData: createFluentLottieData(path, preset),
      rendererSettings: { className: 'ui-icon', preserveAspectRatio: 'xMidYMid meet' },
   })
}
