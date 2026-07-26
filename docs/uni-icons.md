# uni-icons 图标类型参考

来源：<https://uniapp.dcloud.net.cn/component/uniui/uni-icons.html>

本清单根据项目当前安装的 `@dcloudio/uni-ui` `1.5.12` 中 `uni-icons` 的图标映射整理。使用时通过 `type` 属性传入对应名称，例如：`<UniIcons type="home" :size="22" />`。

## 可用类型

- `arrow-down`、`arrow-left`、`arrow-right`、`arrow-up`
- `auth`、`auth-filled`
- `back`、`bars`
- `calendar`、`calendar-filled`
- `camera`、`camera-filled`
- `cart`、`cart-filled`
- `chat`、`chat-filled`、`chatboxes`、`chatboxes-filled`、`chatbubble`、`chatbubble-filled`
- `checkbox`、`checkbox-filled`、`checkmarkempty`
- `circle`、`circle-filled`、`smallcircle`、`smallcircle-filled`
- `clear`、`close`、`closeempty`
- `cloud-download`、`cloud-download-filled`、`cloud-upload`、`cloud-upload-filled`
- `color`、`color-filled`、`compose`
- `contact`、`contact-filled`
- `down`（别名：`bottom`）、`left`、`right`、`up`（别名：`top`）
- `download`、`download-filled`
- `email`、`email-filled`
- `eye`、`eye-filled`、`eye-slash`、`eye-slash-filled`
- `fire`、`fire-filled`
- `flag`、`flag-filled`
- `folder-add`、`folder-add-filled`
- `font`、`forward`
- `gear`、`gear-filled`
- `gift`、`gift-filled`
- `hand-down`、`hand-down-filled`、`hand-up`、`hand-up-filled`
- `headphones`
- `heart`、`heart-filled`
- `help`、`help-filled`
- `home`、`home-filled`
- `image`、`image-filled`、`images`、`images-filled`
- `info`、`info-filled`
- `link`、`list`
- `location`、`location-filled`
- `locked`、`locked-filled`
- `loop`
- `mail-open`、`mail-open-filled`
- `map`、`map-filled`、`map-pin`、`map-pin-ellipse`
- `medal`、`medal-filled`
- `mic`、`mic-filled`、`micoff`、`micoff-filled`
- `minus`、`minus-filled`
- `more`、`more-filled`
- `navigate`、`navigate-filled`
- `notification`、`notification-filled`
- `paperclip`、`paperplane`、`paperplane-filled`
- `person`、`person-filled`、`personadd`、`personadd-filled`、`personadd-filled-copy`
- `phone`、`phone-filled`
- `plus`、`plus-filled`、`plusempty`
- `pulldown`、`pyq`、`qq`
- `redo`、`redo-filled`
- `refresh`、`refresh-filled`、`refreshempty`、`reload`
- `scan`、`search`
- `settings`、`settings-filled`
- `shop`、`shop-filled`
- `sound`、`sound-filled`
- `spinner-cycle`
- `staff`、`staff-filled`
- `star`、`star-filled`、`starhalf`
- `trash`、`trash-filled`
- `tune`、`tune-filled`
- `undo`、`undo-filled`
- `upload`、`upload-filled`
- `videocam`、`videocam-filled`
- `vip`、`vip-filled`
- `wallet`、`wallet-filled`
- `weibo`、`weixin`

## 导航使用规则

- 选择图标前先检查本文件，禁止使用未列出的类型。
- 主导航的未选中与选中状态使用同一图标类型，仅改变颜色；避免因切换图标造成布局跳动。
- 更新 `@dcloudio/uni-ui` 后，需要根据该依赖中的 `uniicons_file_vue.js` 同步更新本文件。
