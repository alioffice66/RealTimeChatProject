from rest_framework import generics
from django.utils.decorators import method_decorator
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
from django.views import View
from .models import Room, Message
from .serializers import RoomSerializer, MessageSerializer


@method_decorator(csrf_exempt, name='dispatch')
class RoomListCreateView(generics.ListCreateAPIView):
    queryset = Room.objects.all().order_by('created_at')
    serializer_class = RoomSerializer

    def perform_create(self, serializer):
        creator_user_id = self.request.data.get('creator_user_id')
        serializer.save(creator_user_id=creator_user_id)


@method_decorator(csrf_exempt, name='dispatch')
class MessageListView(generics.ListAPIView):
    serializer_class = MessageSerializer

    def get_queryset(self):
        room_id = self.kwargs['room_id']
        return Message.objects.filter(room_id=room_id).order_by('created_at')


@method_decorator(csrf_exempt, name='dispatch')
class LoginView(View):
    def post(self, request):
        import json
        body = json.loads(request.body or '{}')
        user_id = body.get('userId')
        if not user_id:
            return JsonResponse({'error': 'userId required'}, status=400)
        request.session['user_id'] = user_id
        return JsonResponse({'ok': True, 'userId': user_id})


@method_decorator(csrf_exempt, name='dispatch')
class LogoutView(View):
    def post(self, request):
        request.session.flush()
        return JsonResponse({'ok': True})


@method_decorator(csrf_exempt, name='dispatch')
class MeView(View):
    def get(self, request):
        return JsonResponse({'userId': request.session.get('user_id')})

# Create your views here.
