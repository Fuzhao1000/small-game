import { _decorator, Component, Node, Sprite, Button, SpriteFrame, Texture2D, sys, resources } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('AvatarUpload')
export class AvatarUpload extends Component {

    @property(Node)
    avatarNode: Node = null;  // 显示头像的节点，含 Sprite 组件

    @property(Button)
    uploadButton: Button = null; // 上传按钮

    private inputFileElement: HTMLInputElement;

    onLoad() {
        // 创建隐藏的文件选择 input 元素
        this.createFileInputElement();

        // 绑定上传按钮的点击事件
        this.uploadButton.node.on("click", this.onUploadButtonClick, this);

        // 检查是否有保存的头像，如果有则加载
        this.loadSavedAvatar();
    }

    // 创建文件选择的 input 元素
    createFileInputElement() {
        this.inputFileElement = document.createElement("input");
        this.inputFileElement.type = "file";
        this.inputFileElement.accept = "image/*";  // 只接受图片类型
        this.inputFileElement.style.display = "none";  // 隐藏此元素

        // 当选择文件时触发的事件
        this.inputFileElement.addEventListener("change", this.onFileSelected.bind(this));
        document.body.appendChild(this.inputFileElement);  // 将 input 元素加入到 body 中
    }

    // 上传按钮点击事件
    onUploadButtonClick() {
        // 触发文件选择框
        this.inputFileElement.click();
    }

    // 文件选择后触发的事件
    onFileSelected(event: Event) {
        const file = (event.target as HTMLInputElement).files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            const imageData = e.target.result as string;

            // 将图片存储到 localStorage 中（Base64 格式）
            sys.localStorage.setItem("avatar", imageData);

            // 创建 SpriteFrame 来显示图片
            this.setAvatarImage(imageData);
        };

        reader.readAsDataURL(file);  // 读取图片文件
    }

    // 显示存储的头像
    loadSavedAvatar() {
        const savedAvatar = sys.localStorage.getItem("avatar");
        if (savedAvatar) {
            this.setAvatarImage(savedAvatar);
        }
    }

    // 设置头像图片
    setAvatarImage(imageData: string) {
        const image = new Image();
        image.src = imageData;  // 设置 Base64 图片数据

        // 等待图片加载完成后再设置为纹理
        image.onload = () => {
            const texture = new Texture2D();
           // texture.image = image;  // 将 Image 对象加载到纹理中

            const spriteFrame = new SpriteFrame();
            spriteFrame.texture = texture;

            // 将 SpriteFrame 设置为头像节点的 Sprite 组件的显示图片
            const avatarSprite = this.avatarNode.getComponent(Sprite);
            avatarSprite.spriteFrame = spriteFrame;
        };
    }

    // 清理 input 元素（如果需要）
    onDestroy() {
        document.body.removeChild(this.inputFileElement);
    }
}
