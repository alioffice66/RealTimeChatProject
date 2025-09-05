import json
from channels.generic.websocket import AsyncWebsocketConsumer
from channels.db import database_sync_to_async
from .models import Room, Message


class RoomConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.room_id = self.scope['url_route']['kwargs']['room_id']
        self.group_name = f"room_{self.room_id}"
        await self.channel_layer.group_add(self.group_name, self.channel_name)
        await self.accept()
        # announce join as a system message using session user
        session = self.scope.get('session')
        user_id = session.get('user_id') if session else None
        if user_id:
            await self.save_message(self.room_id, user_id, f"{user_id} joined the room", is_system=True)
            await self.channel_layer.group_send(
                self.group_name,
                {"type": "chat.message", "userId": user_id, "content": f"{user_id} joined the room", "is_system": True},
            )

    async def disconnect(self, code):
        await self.channel_layer.group_discard(self.group_name, self.channel_name)

    async def receive(self, text_data=None, bytes_data=None):
        if not text_data:
            return
        data = json.loads(text_data)
        session = self.scope.get('session')
        user_id = (session.get('user_id') if session else None) or data.get('userId')
        content = data.get('content')
        if user_id and content:
            await self.save_message(self.room_id, user_id, content)
            await self.channel_layer.group_send(
                self.group_name,
                {"type": "chat.message", "userId": user_id, "content": content},
            )

    async def chat_message(self, event):
        await self.send(text_data=json.dumps({"userId": event.get("userId"), "content": event.get("content"), "is_system": event.get("is_system", False)}))

    @database_sync_to_async
    def save_message(self, room_id, user_id, content, is_system: bool = False):
        room = Room.objects.get(id=room_id)
        Message.objects.create(room=room, user_id=user_id, content=content, is_system=is_system)


