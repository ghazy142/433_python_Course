import matplotlib.pyplot as plt
import numpy as np
import pendulum as p  # datetime handler -
# may require to install poetry first, then add pendulum with poetry add pendulum command
import datetime
import time


# Task 1 - Showing current time of cities around the world
def timeZones():
    cities = ['Europe/Budapest',
              'Europe/London',
              'Europe/Paris',
              'America/New_York',
              'America/Toronto',
              'America/Vancouver',
              'Australia/Sydney']
    times = []
    for city in cities:
        now = p.now(city)
        now = now.to_datetime_string()
        times.append(now)
    for item in range(len(times)):
        print(cities[item], ":", times[item])
timeZones()


# Task 2 - Creating a package and module
from mypackage import Lesson_07_base as mp
# import mypackage.Lesson_07_base as mp

# Task 3 - Using our package
def usingMyPackage():
    num_1 = 33
    num_2 = 24
    avg = mp.average(num_1, num_2)
    print(avg)
    p = mp.power(num_1, num_2)
    print(p)
    print(mp.primeFinder(20))
    print(mp.matrixGenerator())
usingMyPackage()

# Task 4 - Datetime handling
print(datetime.datetime.now())
print(datetime.date.today())
print(datetime.date.today().strftime("%A"))
print(datetime.date.today().strftime("%a"))
print(datetime.date.today().strftime("%B"))

# Week of the year
# Weekday if the week
# Day of the year
# Day of the month
print("Week number of the year: ", datetime.date.today().strftime("%W"))
print("Weekday of the week: ", datetime.date.today().strftime("%w"))
print(f"Day of year: {datetime.date.today().strftime('%j')}")
print(f"Day of the month : {datetime.date.today().strftime('%d')}")


# Task 5 - Delta time
today = datetime.date.today()
yesterday = today - datetime.timedelta(days = 1)
tomorrow = today + datetime.timedelta(days = 1)
print('Yesterday : ',yesterday)
print('Today : ',today)
print('Tomorrow : ',tomorrow)


# Extra Task 6 - Linear Algebra
sold_items = [[20, 10], [17, 22]]
income = [350, 500]
item_prices = np.linalg.solve(sold_items,income)

print(item_prices)
