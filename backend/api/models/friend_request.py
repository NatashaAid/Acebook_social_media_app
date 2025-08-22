

from django.db import models



class FriendRequest(models.Model):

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
        return f"Friend request from {self.requestor} to {self.receiver}"



from django.db import models



class FriendRequest(models.Model):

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
        return f"Friend request from {self.requestor} to {self.receiver}"

    # In your FriendRequest model (same file as your original code)

    def save(self, *args, **kwargs):
        is_new = self.pk is None
        old_status = None
        if not is_new:
            try:
                old_status = FriendRequest.objects.get(pk=self.pk).status
            except FriendRequest.DoesNotExist:
                pass

        super().save(*args, **kwargs)

        # Only create friendship if status changed to 'accepted'
        if self.status == 'accepted' and old_status != 'accepted':
            if self.receiver not in self.requestor.friends.all():
                self.requestor.friends.add(self.receiver)
            if self.requestor not in self.receiver.friends.all():
                self.receiver.friends.add(self.requestor)
