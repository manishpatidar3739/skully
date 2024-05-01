class ChatService {
  constructor({ actionCable, cable, current_user_id }) {
    const channelName = "ChatUsersChannel";
    this.channel = cable.setChannel(
      channelName,
      actionCable.subscriptions.create({
        channel: channelName,
        current_user_id: current_user_id,
      })
    );
    this.channel
      .on("received", (data) => {
        const type = "ChatUsersChannel";

        this.handleReceived(type, data);
      })
      .on("connected", () => {
        // this.getChatrooms();
        this.handleConnected("ChatUsersChannel");
      })
      .on("rejected", () => {
        this.handleRejected("ChatUsersChannel");
      })
      .on("disconnected", () => {
        this.handleDisconnected("ChatUsersChannel");
      });
    this.getChatrooms = () => {
      cable.channel(channelName).perform('get_chatrooms', {});
    };
    this.get_messages = (chatroomId, from_start) => {
      console.log("Cable:d ", cable);
      cable
        .channel(channelName)
        .perform("get_messages", { chatroom_id: chatroomId, from_start: true });
    };
    this.sendMessage = (data) => {
      cable.channel(channelName).perform("speak", data);
    };
    this.unsubscribe = () => {
      if (this.channel) {
        this.channel
          .removeListener("received", this.handleReceived)
          .removeListener("connected", this.handleConnected)
          .removeListener("rejected", this.handleDisconnected)
          .removeListener("disconnected", this.handleDisconnected);
        this.channel.unsubscribe();
        delete cable.channels[channelName];
      }
      // if (this.channelLastRead) {
      //   this.channelLastRead
      //     .removeListener("received", this.handleReceived)
      //     .removeListener("connected", this.handleConnected)
      //     .removeListener("rejected", this.handleDisconnected)
      //     .removeListener("disconnected", this.handleDisconnected);
      //   this.channel.unsubscribe();
      //   delete cable.channels[channelName];
      // }
    };
  }
  handleConnected = (data) => {
    console.log(
      `===============> WEBSOCKETS CONNECTED ${data} <==================`
    );
  };
  handleDisconnected = (data) => {
    console.log(
      `===============> WEBSOCKETS DISCONECTED ${data} <==================`
    );
  };
  handleReceived = (type, data) => {
    return data;
  };
  handleRejected = (data) => {
    console.log(`===============> Rejected ${data}<==================`);
  };
}
export default ChatService;
