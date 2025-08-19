

from django.db import models



class FriendsRequest(models.Model):

    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('accepted', 'Accepted'),
        ('denied', 'Denied'),
    ]
    
    requestor=models.ForeignKey('api.User', on_delete=models.CASCADE, related_name="sent_friend_requests")
    receiver=models.ForeignKey('api.User', on_delete=models.CASCADE, related_name="received_friend_requests")
    status=models.CharField(max_length=10,choices=STATUS_CHOICES, default='pending')
    created_at =models.DateTimeField(auto_now_add=True)

    
    class Meta:
        constraints = [
            models.UniqueConstraint(fields=['requestor', 'receiver'], name='unique_friend_request')
        ]

    def __str__(self):
        return f"Friend request from {self.requestor.first_name} {self.requestor.last_name} to {self.receiver.first_name} {self.receiver.last_name}"

