import { _decorator, Component, Slider, AudioSource, Label } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('VolumeControl')
export class VolumeControl extends Component {
    @property(AudioSource)
    audioSource: AudioSource | null = null; // 音频组件

    @property(Label)
    volumeLabel: Label | null = null; // 显示音量的标签

    onSliderChange(slider: Slider) {
        if (this.audioSource) {
            this.audioSource.volume = slider.progress; // 根据滑动条的进度设置音量
        }

        if (this.volumeLabel) {
            const volumePercentage = Math.round(slider.progress * 100); // 计算音量百分比
            this.volumeLabel.string = `${volumePercentage}%`; // 更新音量显示
        }
    }
}