import { useChatApi, useUiStore } from "../../chat/ChatContext.js";
import ChannelNameForm from "./ChannelNameForm.jsx";

const AddChannel = ({ onClose }) => {
  const { addChannel } = useChatApi();
  const setCurrentChannel = useUiStore((state) => state.setCurrentChannel);

  const handleSubmit = async (name) => {
    const channel = await addChannel(name);
    setCurrentChannel(channel.id);
    onClose();
  };

  return <ChannelNameForm onSubmit={handleSubmit} onCancel={onClose} />;
};

export default AddChannel;
