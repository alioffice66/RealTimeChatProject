from django.urls import path
from .views import RoomListCreateView, MessageListView, LoginView, LogoutView, MeView


urlpatterns = [
    path('rooms/', RoomListCreateView.as_view(), name='room-list-create'),
    path('rooms/<int:room_id>/messages/', MessageListView.as_view(), name='room-messages'),
    path('auth/login/', LoginView.as_view()),
    path('auth/logout/', LogoutView.as_view()),
    path('auth/me/', MeView.as_view()),
]


