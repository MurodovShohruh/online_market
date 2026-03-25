from telebot import types

def phone_number_button():
    keyboards = types.ReplyKeyboardMarkup(resize_keyboard=True)
    share_contact = types.KeyboardButton("Phone number", request_contact=True)
    keyboards.row(share_contact)
    return keyboards